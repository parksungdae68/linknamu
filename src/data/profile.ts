export type LinkItem = {
  id: string;
  title: string;
  url: string;
  description?: string;
};

export type Profile = {
  name: string;
  bio: string;
  avatarUrl?: string;
  links: LinkItem[];
};

// TODO: 보여주기용 더미 값입니다. 실제 이름, 소개, 사진, 링크로 바꿔주세요.
export const profile: Profile = {
  name: "김링크",
  bio: "웹을 만들고 배운 것을 기록하는 개발자",
  avatarUrl: "/avatar-placeholder.svg",
  links: [
    { id: "github", title: "GitHub", url: "https://github.com/", description: "코드 저장소" },
    { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com/", description: "경력과 이력" },
    { id: "blog", title: "블로그", url: "https://example.com/", description: "개발 기록" },
  ],
};
