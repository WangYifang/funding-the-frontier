import { namespace } from "d3";

export namespace TestTypes {
  interface NameObj {
    name: string;
    year: number;
  }
}

export namespace GlobalTypes {
  interface PaperGroupSemantics {
    [paperFieldName: string]: number;
  }
}