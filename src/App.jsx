import './App.css';
import { Link } from 'react-router-dom';
import { 
  Menu, 
  CalendarCheck, 
  ArrowRight,
  BookOpenCheck,
  GraduationCap,
  Landmark,
  Network,
  ShieldCheck,
  FileText
} from 'lucide-react';

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-md">
        <div className="container-academic flex h-16 items-center justify-between md:h-20">
          <Link className="flex flex-col leading-tight" to="/">
            <span className="font-heading text-lg font-bold tracking-wide md:text-xl">GAMA travel</span>
            <span className="text-[11px] text-accent-light md:text-xs">柯美旅遊｜學校海外教育參訪規劃顧問</span>
          </Link>
          <nav className="hidden items-center gap-7 lg:flex">
            <Link className="text-sm transition-colors hover:text-accent-light text-accent-light" to="/">首頁</Link>
            <Link className="text-sm transition-colors hover:text-accent-light text-primary-foreground/85" to="/about">關於我們</Link>
            <Link className="text-sm transition-colors hover:text-accent-light text-primary-foreground/85" to="/services">服務項目</Link>
            <Link className="text-sm transition-colors hover:text-accent-light text-primary-foreground/85" to="/destinations">參訪方案</Link>
            <Link className="text-sm transition-colors hover:text-accent-light text-primary-foreground/85" to="/faq">常見問題</Link>
            <Link className="text-sm transition-colors hover:text-accent-light text-primary-foreground/85" to="/cases">服務實績</Link>
            <Link className="rounded-sm bg-accent px-5 py-2 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90" to="/contact">預約諮詢</Link>
          </nav>
          <button className="lg:hidden" aria-label="開啟選單">
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      <main className="flex-1 pb-20 lg:pb-0">
        {/* Hero Section */}
        <section className="relative flex min-h-[78vh] items-center overflow-hidden">
          <img 
            src="https://media.base44.com/images/public/6a5718d14c5db0a4a628bc9c/25de2f857_generated_b717addb.png" 
            alt="library" 
            className="absolute inset-0 h-full w-full object-cover" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 via-secondary/80 to-secondary/40"></div>
          <div className="container-academic relative z-10 py-20">
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-accent-light">專門服務學校與教育機構</p>
            <h1 className="max-w-3xl font-heading text-3xl font-bold leading-tight text-primary-foreground md:text-5xl lg:text-6xl">海外教育參訪，專為學校而規劃。</h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-secondary-foreground/90 md:text-lg">我們是專門服務學校與教育機構的海外教育參訪顧問。從教育目標出發，為貴校規劃安全、具學習深度的國際教育考察與姊妹校交流，讓每一次參訪都成為師生成長的養分。</p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link className="inline-flex items-center justify-center gap-2 rounded-sm bg-accent px-7 py-3.5 text-base font-medium text-accent-foreground transition-opacity hover:opacity-90" to="/contact">
                <CalendarCheck className="h-5 w-5" />
                預約諮詢
              </Link>
              <Link className="inline-flex items-center justify-center gap-2 rounded-sm border border-primary-foreground/40 px-7 py-3.5 text-base font-medium text-primary-foreground transition-colors hover:bg-primary-foreground/10" to="/services">
                了解服務項目
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="border-b border-border bg-background">
          <div className="container-academic py-16 md:py-24">
            <div className="mb-12 max-w-2xl">
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-accent">服務對象</p>
              <h2 className="font-heading text-2xl font-bold md:text-4xl">專為教育機構而生的海外參訪規劃</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">我們專門服務各級學校與教育機構的海外教育參訪需求，理解不同教育階段在目標設定、安全與行政上的差異，提供相對應的專業協助。</p>
            </div>
            <div className="grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-3">
              <div className="bg-card p-8">
                <BookOpenCheck className="mb-5 h-8 w-8 text-accent" />
                <h3 className="font-heading text-xl font-bold">國民中小學</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">結合課程學習目標的海外教育見學，讓學生在安全陪伴下拓展國際視野的第一步。</p>
              </div>
              <div className="bg-card p-8">
                <GraduationCap className="mb-5 h-8 w-8 text-accent" />
                <h3 className="font-heading text-xl font-bold">高級中等學校</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">呼應多元選修與升學探索，規劃具學術深度與生涯啟發的國際教育參訪。</p>
              </div>
              <div className="bg-card p-8">
                <Landmark className="mb-5 h-8 w-8 text-accent" />
                <h3 className="font-heading text-xl font-bold">大專院校</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">媒合海外名校與研究機構，安排學術交流、實地考察與姊妹校締結。</p>
              </div>
            </div>
          </div>
        </section>

        {/* Advantages Section */}
        <section className="bg-muted/40">
          <div className="container-academic py-16 md:py-24">
            <div className="mb-12 max-w-2xl">
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-accent">服務優勢</p>
              <h2 className="font-heading text-2xl font-bold md:text-4xl">為什麼學校選擇與我們合作</h2>
            </div>
            <div className="grid gap-8 md:grid-cols-2">
              <div className="flex gap-5">
                <div className="flex h-12 w-12 flex-none items-center justify-center rounded-sm bg-primary text-primary-foreground">
                  <Network className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold">在地窗口對接</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">於參訪地區建立在地聯絡窗口，直接對接海外學校、教育機構與姊妹校，降低溝通門檻與不確定性。</p>
                </div>
              </div>
              <div className="flex gap-5">
                <div className="flex h-12 w-12 flex-none items-center justify-center rounded-sm bg-primary text-primary-foreground">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold">安全規劃優先</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">從參訪動線、住宿選擇到緊急應變機制，全程以師生安全為核心，建構完整保障。</p>
                </div>
              </div>
              <div className="flex gap-5">
                <div className="flex h-12 w-12 flex-none items-center justify-center rounded-sm bg-primary text-primary-foreground">
                  <BookOpenCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold">參訪結合學習成果</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">依學校教育目標客製參訪內容，讓海外教育參訪不只是移動，而是可評量、可延展的學習經驗。</p>
                </div>
              </div>
              <div className="flex gap-5">
                <div className="flex h-12 w-12 flex-none items-center justify-center rounded-sm bg-primary text-primary-foreground">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold">簽證與行政協助</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">協助辦理簽證、保險、文件準備等行政事務，減輕校方承辦人員的作業負擔。</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="border-y border-border bg-background">
          <div className="container-academic py-16 md:py-24">
            <div className="mb-12 max-w-2xl">
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-accent">服務流程</p>
              <h2 className="font-heading text-2xl font-bold md:text-4xl">從願景到啟程：我們的合作流程</h2>
            </div>
            <div className="grid gap-px overflow-hidden border border-border md:grid-cols-5">
              <div className="bg-card p-7">
                <span className="font-heading text-3xl font-bold text-accent/70">01</span>
                <h3 className="mt-3 font-heading text-lg font-bold">諮詢</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">了解學校的教育目標、預算與初步需求。</p>
              </div>
              <div className="bg-card p-7">
                <span className="font-heading text-3xl font-bold text-accent/70">02</span>
                <h3 className="mt-3 font-heading text-lg font-bold">規劃</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">依目標設計客製化參訪草案與學習架構。</p>
              </div>
              <div className="bg-card p-7">
                <span className="font-heading text-3xl font-bold text-accent/70">03</span>
                <h3 className="mt-3 font-heading text-lg font-bold">確認</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">與校方反覆討論修正，確認參訪內容與細節。</p>
              </div>
              <div className="bg-card p-7">
                <span className="font-heading text-3xl font-bold text-accent/70">04</span>
                <h3 className="mt-3 font-heading text-lg font-bold">出發</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">落實交通、住宿、安全與行政準備後啟程。</p>
              </div>
              <div className="bg-card p-7">
                <span className="font-heading text-3xl font-bold text-accent/70">05</span>
                <h3 className="mt-3 font-heading text-lg font-bold">售後</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">參訪結束後提供成果整理與後續服務支援。</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-primary text-primary-foreground">
          <div className="container-academic py-16 text-center md:py-24">
            <h2 className="font-heading text-2xl font-bold md:text-4xl">免費諮詢您的參訪計畫</h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-primary-foreground/85">無論您正構思何種海外教育參訪，歡迎與我們聯繫，由專業顧問為您評估可行性與規劃方向。</p>
            <Link className="mt-8 inline-flex items-center gap-2 rounded-sm bg-accent px-8 py-4 text-base font-medium text-accent-foreground transition-opacity hover:opacity-90" to="/contact">
              <CalendarCheck className="h-5 w-5" />
              立即預約諮詢
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground">
        <div className="container-academic py-12 md:py-16">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <div className="flex flex-col leading-tight">
                <span className="font-heading text-xl font-bold text-primary-foreground">GAMA travel</span>
                <span className="text-sm text-accent-light">柯美旅遊</span>
              </div>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-secondary-foreground/75">學校海外教育參訪規劃顧問。為國中小、高中、大學等教育機構，量身規劃安全、具教育深度的海外教育參訪。</p>
            </div>
            <div>
              <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-accent-light">網站導覽</h3>
              <ul className="grid gap-2 text-sm">
                <li><Link className="text-secondary-foreground/80 transition-colors hover:text-primary-foreground" to="/">首頁</Link></li>
                <li><Link className="text-secondary-foreground/80 transition-colors hover:text-primary-foreground" to="/about">關於我們</Link></li>
                <li><Link className="text-secondary-foreground/80 transition-colors hover:text-primary-foreground" to="/services">服務項目</Link></li>
                <li><Link className="text-secondary-foreground/80 transition-colors hover:text-primary-foreground" to="/destinations">參訪方案</Link></li>
                <li><Link className="text-secondary-foreground/80 transition-colors hover:text-primary-foreground" to="/faq">常見問題</Link></li>
                <li><Link className="text-secondary-foreground/80 transition-colors hover:text-primary-foreground" to="/cases">服務實績</Link></li>
                <li><Link className="text-secondary-foreground/80 transition-colors hover:text-primary-foreground" to="/contact">預約諮詢</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-accent-light">服務對象</h3>
              <ul className="grid gap-2 text-sm text-secondary-foreground/80">
                <li>國民中小學</li>
                <li>高級中等學校</li>
                <li>大專院校</li>
                <li>教育局及教育機構</li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t border-secondary-foreground/15 pt-6 text-xs text-secondary-foreground/60">© 2026 GAMA travel / 柯美旅遊．All rights reserved.</div>
        </div>
      </footer>

      {/* Mobile Bottom Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 lg:hidden">
        <Link className="flex items-center justify-center gap-2 bg-accent px-6 py-4 text-base font-medium text-accent-foreground shadow-[0_-2px_10px_rgba(0,0,0,0.15)]" to="/contact">
          <CalendarCheck className="h-5 w-5" />
          預約免費諮詢
        </Link>
      </div>
    </div>
  );
}

export default App;
