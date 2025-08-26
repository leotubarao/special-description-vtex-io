declare module '*.css' {
  interface ClassNames {
    [className: string]: string
  }

  const classNames: ClassNames
  export = classNames
}


export interface TimeSplit {
  hours: string,
  minutes: string,
  seconds: string
}

declare global {
  interface Date {
    $timeDifference(timeUTC: string): {
      difference: number
      time: {
        days: number
        hours: number
        minutes: number
        seconds: number
      }
    }
    $detectDateFormat(strDate: string): string | null

  }
}