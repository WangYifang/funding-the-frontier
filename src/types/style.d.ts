import { namespace } from "d3";

export namespace GlobalStyle {
  interface SVGSize {
    width: number;
    height: number;
    margin: number;
  }
  interface ViewSize {
    width: number;
    height: number;
    margin: number;
    padding: number;
  }
  interface PanelStyle {
    panelHeaderHeight: number;
  }
}