import './setup-globals'
import { Suspense } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import { ScrollToTop } from '../components/ScrollToTop'
import { RouteLoadingFallback } from '../components/RouteLoadingFallback'
import { RouteSeo } from '../seo/RouteSeo'
import Landing from '../pages/Landing'
import LocationSushantLok from '../pages/Location/SushantLok'
import { patchIndexHtmlHead } from '../seo/patchIndexHtml'
import {
  getLocationSushantLokHeadMeta,
  HOME_DESCRIPTION,
  LOCATION_SUSHANT_LOK_PATH,
} from '../seo/site'
import type { ReactNode } from 'react'

function PrerenderTree({
  path,
  children,
}: {
  path: string
  children: ReactNode
}) {
  return (
    <StaticRouter location={path}>
      <ScrollToTop />
      <RouteSeo />
      <Suspense fallback={<RouteLoadingFallback />}>
        {children}
      </Suspense>
    </StaticRouter>
  )
}

export function renderHomeMarkup(): string {
  return renderToStaticMarkup(
    <PrerenderTree path="/">
      <Landing />
    </PrerenderTree>,
  )
}

export function renderLocationSushantLokMarkup(): string {
  return renderToStaticMarkup(
    <PrerenderTree path={LOCATION_SUSHANT_LOK_PATH}>
      <LocationSushantLok />
    </PrerenderTree>,
  )
}

export function buildLocationSushantLokIndexHtml(templateHtml: string): string {
  const markup = renderLocationSushantLokMarkup()
  const withRoot = injectRootMarkup(templateHtml, markup)
  const locationMeta = getLocationSushantLokHeadMeta()
  return patchIndexHtmlHead(withRoot, locationMeta, {
    forbidInDescription: [HOME_DESCRIPTION],
  })
}

function injectRootMarkup(html: string, staticMarkup: string): string {
  const rootPattern = /<div id="root">\s*<\/div>/
  if (!rootPattern.test(html)) {
    throw new Error('[prerender] Could not find empty #root in template HTML')
  }
  return html.replace(rootPattern, `<div id="root">${staticMarkup}</div>`)
}