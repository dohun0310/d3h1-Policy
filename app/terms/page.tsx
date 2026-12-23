import Document from "@/components/Document";
import Content from "@/content/terms.mdx";

const title = "이용약관";
const sections = {
  purpose: "제1조 목적",
  definitions: "제2조 정의",
  notice: "제3조 약관의 게시와 변경",
  application: "제4조 약관의 적용",
  service: "제5조 서비스의 제공",
  change: "제6조 서비스의 변경과 중단",
  timetable: "제7조 시간표 마법사의 이용",
  comments: "제8조 블로그 댓글",
  duties: "제9조 이용자의 의무",
  ip: "제10조 지식재산권",
  restriction: "제11조 이용 제한",
  liability: "제12조 책임의 제한",
  privacy: "제13조 개인정보 보호",
  contact: "제14조 문의와 분쟁 해결",
  jurisdiction: "제15조 준거법과 재판관할",
  addendum: "부칙",
};

export const metadata = { title, alternates: { canonical: "/terms" } };

export default function Page() {
  return (
    <Document title={title} sections={sections}>
      <Content />
    </Document>
  );
}
