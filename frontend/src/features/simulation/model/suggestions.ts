export interface EmailSuggestion {
    email: string;
    name: string;
}

const includesSearchText = (value: string, searchText: string) =>
    value.toLowerCase().includes(searchText.toLowerCase());

export const filterEmailSuggestions = (
    suggestions: EmailSuggestion[],
    inputValue: string,
    excludedEmails: string[]
) => suggestions.filter((suggestion) => (
    !excludedEmails.includes(suggestion.email) &&
    (
        includesSearchText(suggestion.name, inputValue) ||
        includesSearchText(suggestion.email, inputValue)
    )
));

export const filterStringSuggestions = (
    suggestions: string[],
    inputValue: string,
    excludedValues: string[]
) => suggestions.filter((suggestion) => (
    !excludedValues.includes(suggestion) &&
    includesSearchText(suggestion, inputValue)
));

export const appendUniqueString = (values: string[], value: string) =>
    values.includes(value) ? values : [...values, value];

export const appendLimitedUniqueString = (
    values: string[],
    value: string,
    maxItems?: number
) => {
    if (maxItems && values.length >= maxItems) {
        return maxItems === 1 ? [value] : values;
    }

    return appendUniqueString(values, value);
};

export const removeString = (values: string[], valueToRemove: string) =>
    values.filter((value) => value !== valueToRemove);

export const isValidEmailAddress = (email: string) =>
    /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
