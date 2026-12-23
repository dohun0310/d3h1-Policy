import Content from "@/content/history.mdx";

export const metadata = {
  title: "2023년 개인정보 처리방침 · 보관본",
  alternates: { canonical: "/privacy/2023" },
};

export default function History() {
  return (
    <article className="history">
      <div className="intro">
        <strong>이전 안내 · 2023. 01. 01. 기준</strong>
        <h1>Privacy Policy</h1>
        <p>당시 문구를 보존한 기록으로, 현재의 정보 처리 현황을 설명하지 않습니다.</p>
      </div>
      <Content />
    </article>
  );
}
