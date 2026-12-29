import { ListRow } from '@/shared/components/ListRow'
import { songs } from './SongsData'

export function MusicPage() {
    return (
        <div className="flex flex-col items-start gap-5">
            <h1 className="text-2xl font-bold sm:text-3xl">music.</h1>
            <ul className="w-full max-w-2xl divide-y divide-line border-y border-line">
                {songs.map((song) => (
                    <li key={song.link}>
                        <ListRow
                            title={song.name}
                            href={song.link}
                            description={song.description}
                        >
                            {[...song.genres]
                                .sort((a, b) => a.localeCompare(b, 'en'))
                                .map((genre) => (
                                    <span
                                        key={genre}
                                        className="rounded-full border border-line px-2.5 py-0.5 text-xs text-copy-muted"
                                    >
                                        {genre}
                                    </span>
                                ))}
                        </ListRow>
                    </li>
                ))}
            </ul>
        </div>
    )
}
