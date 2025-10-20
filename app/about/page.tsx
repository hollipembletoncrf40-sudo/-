export const metadata = {
  title: '关于',
  description: '关于本站与作者',
};

export default function AboutPage() {
  return (
    <article className="prose">
      <h1>关于本站</h1>
      <p>
        这是一个使用 Next.js 14、Tailwind CSS 与 MDX 构建的静态博客，支持暗色模式与代码高亮，并且可以部署到 GitHub Pages。
      </p>
      <h2>关于作者</h2>
      <p>热爱开源与前端技术，喜欢分享与记录。欢迎通过 Issues 与我交流～</p>
    </article>
  );
}
