export interface IMaterialReqCategoryListEntities {
    cat_code: string;
    cat_desc: string;
}

export class MaterialReqCategoryListEntities {
    private readonly cat_code: string;
    private readonly cat_desc: string;

    constructor(props: IMaterialReqCategoryListEntities) {
        this.cat_code = props.cat_code;
        this.cat_desc = props.cat_desc;
    }

    public get CategoryCode(): string {
        return this.cat_code;
    }

    public get CategoryDesc(): string {
        return this.cat_desc;
    }
}
