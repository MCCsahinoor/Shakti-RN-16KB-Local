export interface MediaDataProps {
    id: number;
    media_type: string;
    media_url: string;
    thumbnail_url: string;
}

export class MediaData {
    private readonly id: number;
    private readonly media_type: string;
    private readonly media_url: string;
    private readonly thumbnail_url: string;

    constructor(props: MediaDataProps) {
        this.id = props.id;
        this.media_type = props.media_type;
        this.media_url = props.media_url;
        this.thumbnail_url = props.thumbnail_url;
    }

    public get MediaDataId(): number {
        return this.id;
    }

    public get MediaDataMediaType(): string {
        return this.media_type;
    }

    public get MediaDataMediaUrl(): string {
        return this.media_url;
    }

    public get MediaDataMediaThumbnailUrl(): string {
        return this.thumbnail_url;
    }
}
