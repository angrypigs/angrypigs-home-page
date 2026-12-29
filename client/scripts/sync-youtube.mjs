import { randomUUID } from 'node:crypto'
import { readFile, rename, rm, writeFile } from 'node:fs/promises'
import { format, resolveConfig } from 'prettier'

const uploadsPlaylist = 'UUMbaG_FO2KgOyCe8TPIGnQw'
const catalogUrl = new URL('../src/features/home/youtube-videos.json', import.meta.url)
const pageSize = 50

async function requestYouTube(resource, params, apiKey) {
    const url = new URL(`https://www.googleapis.com/youtube/v3/${resource}`)
    url.search = new URLSearchParams({ ...params, key: apiKey }).toString()
    const response = await fetch(url, { signal: AbortSignal.timeout(10_000) })
    if (!response.ok) {
        throw new Error(`YouTube Data API (${resource}) zwróciło HTTP ${response.status}.`)
    }

    const data = await response.json()
    if (!Array.isArray(data.items)) throw new Error('YouTube zwrócił nieoczekiwane dane.')
    return data
}

async function listUploads(apiKey) {
    const videoIds = new Set()
    const pageTokens = new Set()
    let pageToken

    do {
        const page = await requestYouTube(
            'playlistItems',
            {
                part: 'contentDetails',
                playlistId: uploadsPlaylist,
                maxResults: String(pageSize),
                fields: 'nextPageToken,items(contentDetails/videoId)',
                ...(pageToken && { pageToken }),
            },
            apiKey,
        )
        for (const item of page.items) videoIds.add(item.contentDetails.videoId)
        pageToken = page.nextPageToken
        if (pageTokens.has(pageToken)) throw new Error('YouTube powtórzył stronę wyników.')
        pageTokens.add(pageToken)
    } while (pageToken)

    return [...videoIds]
}

async function syncCatalog(apiKey) {
    const videoIds = await listUploads(apiKey)
    const publicTitles = new Map()

    for (let index = 0; index < videoIds.length; index += pageSize) {
        const { items } = await requestYouTube(
            'videos',
            {
                part: 'snippet,status',
                id: videoIds.slice(index, index + pageSize).join(','),
                fields: 'items(id,snippet/title,status/privacyStatus)',
            },
            apiKey,
        )
        for (const video of items) {
            if (video.status.privacyStatus === 'public') {
                publicTitles.set(video.id, video.snippet.title)
            }
        }
    }

    if (publicTitles.size === 0) throw new Error('YouTube nie zwrócił żadnych publicznych filmów.')

    const previousJson = await readFile(catalogUrl, 'utf8')
    const previousEntries = new Map(JSON.parse(previousJson).map((video) => [video.url, video]))
    const catalog = []

    for (const id of videoIds) {
        if (!publicTitles.has(id)) continue
        const url = `https://www.youtube.com/watch?v=${id}`
        catalog.push({ ...previousEntries.get(url), title: publicTitles.get(id), url })
    }

    const file = 'src/features/home/youtube-videos.json'
    const config = await resolveConfig(file)
    const json = await format(JSON.stringify(catalog), { ...config, filepath: file })
    if (json !== previousJson) {
        const tempUrl = new URL(`youtube-videos.${randomUUID()}.tmp`, catalogUrl)
        try {
            await writeFile(tempUrl, json, { flag: 'wx' })
            await rename(tempUrl, catalogUrl)
        } finally {
            await rm(tempUrl, { force: true })
        }
    }

    console.log(`Katalog YouTube – ${catalog.length} publicznych materiałów.`)
}

const optional = process.argv.includes('--optional')
try {
    try {
        process.loadEnvFile(new URL('../.env.local', import.meta.url))
    } catch (error) {
        if (error.code !== 'ENOENT') throw error
    }

    const apiKey = process.env.YOUTUBE_API_KEY?.trim()
    if (apiKey) {
        await syncCatalog(apiKey)
    } else if (!optional) {
        throw new Error('Ustaw YOUTUBE_API_KEY w środowisku lub w client/.env.local.')
    }
} catch (error) {
    console.error(`${error.message} Używam ostatniego zapisanego katalogu.`)
    if (!optional) process.exitCode = 1
}
