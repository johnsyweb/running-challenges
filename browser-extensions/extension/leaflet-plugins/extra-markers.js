// leaflet-extra-markers is published only as ES modules. The build bundles this
// file into a classic script so the extension's code can reach it through L.
import {
  Icon,
  PinCircle,
  PinPentagon,
  PinSquare,
  PinStar,
} from "leaflet-extra-markers";

window.L.ExtraMarkers = { Icon, PinCircle, PinPentagon, PinSquare, PinStar };
