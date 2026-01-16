# git setting

필자가 생각했을 때, 깃은 자동화하면 할 수록 좋은 것 같다.

좋다고 판단하는 이유는 git commit, push, mr 등이 모두 반복적인 작업이기 때문이다.

특히 merge request message를 작성하거나, git commit message를 작성하는 일은 정말 너무 수고스럽지만 반드시 필요한 일이다.

피할 수 없다면 자동화를 하는 것이 좋을 것 같다.

이것도 AI의 힘을 빌려서 대충 써줬으면 좋겠지만, mr의 경우에는 반드시 작성자가 직접 작성해야 한다고 생각한다.

그러면 어떤 부분에서 자동화를 할 수 있을까? 


우선 템플릿이 있으면 도움이 많이 될 것 같다. 처음부터 모든 것을 작성하는 것 보다는 주어진 형식에 따라 작성하는 것이

팀원들도 보기 편하고 작성자도 쉽게 작성할 수 있기 때문이다.

템플릿에는 여러 종류가 있다. 깃에서는 issue, merge request, commit message 등에 template를 적용할 수 있다.

## 1. issue template
이슈의 종류는 정말 많다. 우리가 흔히 사용하는 feature, bug, question 이외에도 오픈소스에서 사용하는 good for first issue 등이 그 예이다.

그러면 이슈 템플릿은 어떻게 작성하는 것이 좋을까?

필자가 생각한 바로는 주요한 이슈 종류에 따라 다르게 작성하는 것이 좋을 것 같다.

예를들어 bug 이슈의 경우에는 어떤 경로로 오류가 발생했는지, 오류가 발생한 상황의 화면은 어떤지, 현재 버전이 무엇인지 등이 필요할 것 같다.

## 2. merge request template
merge request는 github의 pull request와 같다.

assignee, title, description, labels, milestone, reviewers 등을 설정할 수 있으며 pull request와 같이 draft방식으로 할 것인지

merge를 하는 경우, 커밋 내용을 전부 올리는 방식을 사용할것인지 squash merge를 할 것인지 등을 선택할 수 있다.

그렇다면 merge request template에는 어떤 내용이 들어가는 것이 좋을까?

merge request template에는 여태 한 작업 내용과 관련된 이슈 번호, 테스트를 했는지 유무, 테스트 결과 스크린샷 등이 포함될 수 있다.



## 3. commit message template
pr template

