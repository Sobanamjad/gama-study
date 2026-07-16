import { Link } from 'react-router-dom';
import { 
  CalendarCheck,
  Menu
} from 'lucide-react';
import { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({
    school_name: '',
    contact_name: '',
    title: '',
    phone: '',
    email: '',
    destination: '',
    headcount: '',
    planned_time: '',
    requirements: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    // Yeh abhi frontend validation hai
    // Baad mein backend API se connect kar sakte hain
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log('Form Data:', formData);
      setSubmitStatus('success');
      setFormData({
        school_name: '',
        contact_name: '',
        title: '',
        phone: '',
        email: '',
        destination: '',
        headcount: '',
        planned_time: '',
        requirements: ''
      });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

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
            <Link className="text-sm transition-colors hover:text-accent-light text-primary-foreground/85" to="/">首頁</Link>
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
        <section className="border-b border-border bg-secondary text-secondary-foreground">
          <div className="container-academic py-16 md:py-24">
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-accent-light">預約諮詢</p>
            <h1 className="font-heading text-3xl font-bold leading-tight md:text-5xl">預約您的海外教育參訪諮詢</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-secondary-foreground/80 md:text-lg">請填寫下列資訊，我們的顧問將儘速與您聯繫，共同討論適合貴校的參訪規劃方向。</p>
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="border-b border-border">
          <div className="container-academic py-16 md:py-24">
            <div className="mx-auto max-w-2xl">
              
              {/* Success Message */}
              {submitStatus === 'success' && (
                <div className="mb-6 rounded-sm border border-green-500 bg-green-50 p-4 text-green-700">
                  ✅ 感謝您的諮詢！我們的顧問將儘速與您聯繫。
                </div>
              )}

              {/* Error Message */}
              {submitStatus === 'error' && (
                <div className="mb-6 rounded-sm border border-red-500 bg-red-50 p-4 text-red-700">
                  ❌ 送出失敗，請稍後再試或直接來電聯繫我們。
                </div>
              )}

              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="school_name">
                      學校名稱 *
                    </label>
                    <input 
                      id="school_name" 
                      name="school_name" 
                      required 
                      className="w-full rounded-sm border border-input bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent" 
                      placeholder="例：○○高級中學"
                      value={formData.school_name}
                      onChange={handleChange}
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="contact_name">
                      聯絡人姓名 *
                    </label>
                    <input 
                      id="contact_name" 
                      name="contact_name" 
                      required 
                      className="w-full rounded-sm border border-input bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent" 
                      placeholder="您的姓名"
                      value={formData.contact_name}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="title">
                      職稱
                    </label>
                    <input 
                      id="title" 
                      name="title" 
                      className="w-full rounded-sm border border-input bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent" 
                      placeholder="例：教務主任／國際教育承辦"
                      value={formData.title}
                      onChange={handleChange}
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="phone">
                      聯絡電話 *
                    </label>
                    <input 
                      id="phone" 
                      name="phone" 
                      type="tel" 
                      required 
                      className="w-full rounded-sm border border-input bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent" 
                      placeholder="聯絡電話"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="email">
                    Email *
                  </label>
                  <input 
                    id="email" 
                    name="email" 
                    type="email" 
                    required 
                    className="w-full rounded-sm border border-input bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent" 
                    placeholder="電子郵件信箱"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="destination">
                      預計參訪地區
                    </label>
                    <select 
                      id="destination" 
                      name="destination" 
                      className="w-full rounded-sm border border-input bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                      value={formData.destination}
                      onChange={handleChange}
                    >
                      <option value="">請選擇</option>
                      <option value="亞洲">亞洲</option>
                      <option value="歐洲">歐洲</option>
                      <option value="北美">北美</option>
                      <option value="大洋洲">大洋洲</option>
                      <option value="其他地區">其他地區</option>
                      <option value="尚未確定">尚未確定</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="headcount">
                      預計人數
                    </label>
                    <input 
                      id="headcount" 
                      name="headcount" 
                      className="w-full rounded-sm border border-input bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent" 
                      placeholder="例：30 人"
                      value={formData.headcount}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="planned_time">
                    預計時間
                  </label>
                  <input 
                    id="planned_time" 
                    name="planned_time" 
                    className="w-full rounded-sm border border-input bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent" 
                    placeholder="例：2026 年寒假／尚未確定"
                    value={formData.planned_time}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="requirements">
                    需求說明
                  </label>
                  <textarea 
                    id="requirements" 
                    name="requirements" 
                    rows="5" 
                    className="w-full rounded-sm border border-input bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent" 
                    placeholder="請簡述貴校的參訪目標、學習領域或其他需求..."
                    value={formData.requirements}
                    onChange={handleChange}
                  />
                </div>

                <div className="pt-2">
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-primary px-8 py-4 text-base font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60 sm:w-auto"
                  >
                    {isSubmitting ? '送出中...' : '送出諮詢需求'}
                  </button>
                </div>
              </form>
            </div>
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

export default Contact;
