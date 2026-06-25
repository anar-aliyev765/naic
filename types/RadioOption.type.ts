export interface RadioOptionProps {
    purpose: string,
    value: string,
    checked: boolean,
    onChange: (value: string) => void
}