"use client"

import { useEffect } from "react"

declare global {
  interface Window {
    Intercom: any
    intercomSettings: any
  }
}

export function IntercomProvider() {
  useEffect(() => {
    const appId = process.env.NEXT_PUBLIC_INTERCOM_APP_ID

    if (!appId) {
      console.warn("NEXT_PUBLIC_INTERCOM_APP_ID is not defined")
      return
    }

    window.intercomSettings = {
      api_base: "https://api-iam.intercom.io",
      app_id: appId,
      alignment: "left",
    }

    const w = window
    const ic = w.Intercom
    if (typeof ic === "function") {
      ic("reattach_activator")
      ic("update", w.intercomSettings)
    } else {
      const d = document
      const i = ((...args: any[]) => {
        i.c(args)
      }) as any
      i.q = [] as any[]
      i.c = (args: any) => {
        i.q.push(args)
      }
      w.Intercom = i
      const l = () => {
        const s = d.createElement("script")
        s.type = "text/javascript"
        s.async = true
        s.src = `https://widget.intercom.io/widget/${appId}`
        const x = d.getElementsByTagName("script")[0]
        x.parentNode?.insertBefore(s, x)
      }
      if (document.readyState === "complete") {
        l()
      } else {
        w.addEventListener("load", l)
      }
    }

    return () => {
      if (window.Intercom) {
        window.Intercom("shutdown")
      }
    }
  }, [])

  return null
}
