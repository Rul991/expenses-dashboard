export default class {
    private static readonly _halfDay = 12
    private static readonly _dayNames = [
        'Sunday',
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
    ]
    private static readonly _monthNames = [
        'January',
        'February',
        'March',
        'April',
        'May',
        'June',
        'July',
        'August',
        'September',
        'October',
        'November',
        'December'
    ]

    static toHHMM(date: Date) {
        const hours = date.getHours()
        const minutes = date.getMinutes()
        const pmOrAm = hours > this._halfDay ? 'pm' : 'am'

        return `${hours % this._halfDay}:${minutes} ${pmOrAm}`
    }

    static getDayName(day: number) {
        return this._dayNames[day % this._dayNames.length]
    }

    static getMonthName(month: number) {
        return this._monthNames[month % this._monthNames.length]
    }

    static getFullDayName(date: Date) {
        const currentDate = new Date()

        const currentDays = currentDate.getDate()
        const currentMonth = currentDate.getMonth()
        const currentYear = currentDate.getFullYear()

        const dateDays = date.getDate()
        const dateMonth = date.getMonth()
        const dateYear = date.getFullYear()
        const dateDayOfMonth = date.getDay()

        const isToday = currentDays == dateDays &&
            dateMonth == currentMonth &&
            currentYear == dateYear

        const dayName = this.getDayName(dateDayOfMonth)
        const monthName = this.getMonthName(dateMonth)
        
        return isToday ? 
            'Today' : 
            `${dayName}, ${dateDays} ${monthName} ${dateYear}`
    }
}