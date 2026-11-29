import './setup-globals'
import { Suspense } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import { ScrollToTop } from '../components/ScrollToTop'
import { RouteLoadingFallback } from '../components/RouteLoadingFallback'
import { RouteSeo } from '../seo/RouteSeo'
import Landing from '../pages/Landing'

/**
 * Mirrors production `/` shell: ScrollToTopLayout → Landing (eager, no lazy routes).
 */
function HomePrerenderTree() {
  return (
    <StaticRouter location="/">
      <ScrollToTop />
      <RouteSeo />
      <Suspense fallback={<RouteLoadingFallback />}>
        <Landing />
      </Suspense>
    </StaticRouter>
  )
}

export function renderHomeMarkup(): string {
  return renderToStaticMarkup(<HomePrerenderTree />)
}