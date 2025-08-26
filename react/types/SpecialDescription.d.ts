export declare namespace SpecialDescription {
  type List = {
    [key: string]: any
  }

  type Data = {
    renderBlockPdp?: string
    onlyWorkspace?: string
  }

  type Hook = {
    slotsProps: List
    specialDescriptionData: Data | null
    pageUrl: string | null
  }
}
