module.exports = {
    extends: ['@commitlint/config-conventional'],
    rules: {
        'type-enum': [2, 'always', ['feat', 'fix', 'docs', 'style', 'refactor', 'test', 'chore', 'ci']],
        'subject-case': [0] // 제목 대소문자 무시 (한글 사용 등을 위해)
    }
};