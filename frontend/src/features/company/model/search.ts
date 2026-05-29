import type { CompanyDto } from '../types/company.types';

interface TextMatchParts {
    before: string;
    match: string;
    after: string;
}

export const filterCompaniesByName = (
    companies: CompanyDto[],
    searchTerm: string,
    limit = 8
) => {
    const keyword = searchTerm.trim().toLowerCase();
    if (!keyword) return [];

    return companies
        .filter((company) => company.companyName.toLowerCase().includes(keyword))
        .slice(0, limit);
};

export const getCompanyNameMatchParts = (
    companyName: string,
    searchTerm: string
): TextMatchParts | null => {
    const keyword = searchTerm.trim();
    if (!keyword) return null;

    const startIndex = companyName.toLowerCase().indexOf(keyword.toLowerCase());
    if (startIndex === -1) return null;

    return {
        before: companyName.slice(0, startIndex),
        match: companyName.slice(startIndex, startIndex + keyword.length),
        after: companyName.slice(startIndex + keyword.length),
    };
};
