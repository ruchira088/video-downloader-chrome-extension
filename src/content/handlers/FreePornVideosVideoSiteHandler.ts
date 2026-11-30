import { VideoSiteHandler } from "./VideoSiteHandler"

class FreePornVideosVideoSiteHandler implements VideoSiteHandler {
  // The site redirects the bare domain to www, so video pages are only ever shown on www
  readonly hostnames: string[] = ["www.freepornvideos.xxx"]

  buttonContainer(document: Document): HTMLElement | null {
    return document.querySelector("#tab_video_info")
  }

  // Between the title (.headline) and the channel, network and category details (.block-details)
  buttonAnchor(buttonContainer: HTMLElement): Element | null {
    return buttonContainer.querySelector(":scope > .block-details")
  }

  isMatch(url: URL): boolean {
    return url.hostname === "www.freepornvideos.xxx" && url.pathname.startsWith("/videos/")
  }

  // video.js moves the "video-js" class from the <video> element to the wrapper it creates, so match either
  isVideoPage(document: Document): boolean {
    return document.querySelector(".player .video-js") != null
  }
}

export default new FreePornVideosVideoSiteHandler()
