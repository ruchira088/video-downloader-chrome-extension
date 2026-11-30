import pornOneVideoSiteHandler from "./PornOneVideoSiteHandler"
import spankBangVideoSiteHandler from "./SpankBangVideoSiteHandler"
import epornerVideoSiteHandler from "./EPornerVideoSiteHandler"
import youTubeVideoSiteHandler from "./YouTubeVideoSiteHandler"
import xhamsterVideoSiteHandler from "./XHamsterVideoSiteHandler"
import xfreeHdVideoSiteHandler from "./XFreeHdVideoSiteHandler"
import {
  hclipsVideoSiteHandler,
  hdZogVideoSiteHandler,
  hotMovsVideoSiteHandler,
  txxxVideoSiteHandler,
  uporniaVideoSiteHandler,
} from "./TxxxNetworkVideoSiteHandler"
import sxyPrnVideoSiteHandler from "./SxyPrnVideoSiteHandler"
import freshPornoVideoSiteHandler from "./FreshPornoVideoSiteHandler"
import freePornVideosVideoSiteHandler from "./FreePornVideosVideoSiteHandler"

export interface VideoSiteHandler {
  hostnames: string[]

  isMatch: (url: URL) => boolean

  isVideoPage: (document: Document) => boolean

  buttonContainer: (document: Document) => HTMLElement | null

  /**
   * The child of the button container that the download section is inserted before. Without one, or when it returns
   * null, the section is appended to the end of the container.
   */
  buttonAnchor?: (buttonContainer: HTMLElement) => Element | null
}

export const videoSiteHandlers: VideoSiteHandler[] = [
  pornOneVideoSiteHandler,
  spankBangVideoSiteHandler,
  epornerVideoSiteHandler,
  youTubeVideoSiteHandler,
  xhamsterVideoSiteHandler,
  xfreeHdVideoSiteHandler,
  hclipsVideoSiteHandler,
  hdZogVideoSiteHandler,
  txxxVideoSiteHandler,
  hotMovsVideoSiteHandler,
  uporniaVideoSiteHandler,
  sxyPrnVideoSiteHandler,
  freshPornoVideoSiteHandler,
  freePornVideosVideoSiteHandler,
]

export const isSupportedHost = (hostname: string): boolean =>
  videoSiteHandlers.some((videoSiteHandler) => videoSiteHandler.hostnames.includes(hostname))
