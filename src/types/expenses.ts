export type ExpenseType = 'entertainment' | 'food' | 'grocery' | 'housing' | 'transport'

export type Expense = {
    type: ExpenseType
    price: number
    date: Date
    product: string
}

export type DayExpense = {
    expenses: Expense[]
    date: Date
}

export type ExpensesListProps = {
    expenses: DayExpense[]
}