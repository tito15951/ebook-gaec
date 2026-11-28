import { MatchPair } from "../components/drag-drop/drag-drop.component";

export interface Module {
    id: number;
    name: string;
    titleNavbar: string;
    childrens: SubModule[];
    image?: string;
    text?: string;
    redirect?: string;
    color?: string;
    sizeTitle?: number;
    mainModule?: boolean;
    imageSummary?: string;
    videoUrl?: string;
    isCertificate?: boolean;
    nombreGuardado?: string | null;
    contentBlocks?: ContentBlock[];
}

export interface ContentBlock {
    type: 'heading' | 'text' | 'paragraph' | 'list' | 'image' | 'callout';
    content?: string;
    text?: string;
    items?: string[];
    src?: string;
    alt?: string;
    caption?: string;
    placeholderLabel?: string;
}

export interface Question{
    type: 'UnicaRespuesta' | 'MultipleRespuesta' | 'Rellenar' | 'Drag' | 'VerdaderoFalso';
    text: string;
    answers?: string[];
    corrects?: string;
    help?: string;
    textToComplete?: string;
    validOptions?: string[];
    drags?: MatchPair[];
    textoCorrecto?: string;
}

export interface SubModule{
    id: number;
    name: string;
    redirect?: string;
    image?: string;
    color: string;
    numModulo: number;
    type: 'questionary' | 'slides' | 'text' | 'submodule',
    finished: boolean;
    slides?: string[],
    audio?: string,
    text?: string;
    questionary?: Question[],
    rateToPass?: number,
    actualCalification?: number,
    cuestionaryTried?: boolean,
    timeLoading?: number,
    timeFinished?: number,
    childrens?: SubModule[];
    contentBlocks?: ContentBlock[];
}
