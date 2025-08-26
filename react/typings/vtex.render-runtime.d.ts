declare module 'vtex.render-runtime' {
  interface Runtime {
    setQuery: (vars: { skuId: string }, options?: { replace?: boolean }) => void
    query?: { skuId?: string }
    ensureSession: () => Promise<void>
  }

  interface NavigateOptions {
    fallbackToWindowLocation?: boolean
    hash?: string
    page?: string
    params?: any
    query?: any
    replace?: boolean
    rootPath?: string
    scrollOptions?: false | {
      baseElementId: string,
      behavior: 'auto' | 'smooth'
      left: number
      top: number
    }
    skipSetPath?: boolean
    to?: string
  }

  export const LoadingContextProvider

  import { Component, ComponentType, ReactElement, ReactType } from 'react'

  export interface NavigationOptions {
    page: string
    params?: any
  }

  export interface RenderContextProps {
    runtime: {
      navigate: (options: NavigationOptions) => void
    }
  }

  interface ExtensionPointProps {
    id: string
    [key: string]: any
  }

  export const ExtensionPoint: ComponentType<ExtensionPointProps>

  interface ChildBlockProps {
    id: string
  }

  export const ChildBlock: ComponentType<ChildBlockProps>
  export const useChildBlock = function ({ id: string }): object { }

  export const useSSR: any
  export const useRuntime: any
  export const Helmet: any
  export const Link: ReactType
  export const NoSSR: ReactElement
  export const RenderContextConsumer: ReactElement
  export const canUseDOM: boolean
  export const withRuntimeContext: <TOriginalProps extends {}>(
    Component: ComponentType<TOriginalProps & RenderContextProps>
  ) => ComponentType<TOriginalProps>
}
