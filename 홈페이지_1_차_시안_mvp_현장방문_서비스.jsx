import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, Phone, MapPin, Wrench, Gauge, Thermometer, CreditCard, Star, ArrowRight } from "lucide-react";

// Accent color can be tweaked here
const ACCENT = "#B65454"; // primary
const SUB = "#4A4A4A";    // secondary

export default function Landing() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-800">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl" style={{background: ACCENT}} />
            <div className="font-bold text-lg">LN Service</div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#services" className="hover:opacity-80">서비스</a>
            <a href="#pricing" className="hover:opacity-80">가격/정책</a>
            <a href="#reviews" className="hover:opacity-80">후기</a>
            <a href="#faq" className="hover:opacity-80">FAQ</a>
            <Button onClick={() => setShowForm(true)} className="rounded-2xl px-5" style={{background: ACCENT}}>즉시 접수</Button>
          </nav>
          <Button onClick={() => setShowForm(true)} className="md:hidden" style={{background: ACCENT}}>접수</Button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0" style={{background: `linear-gradient(120deg, ${ACCENT}11, #00000003)`}} />
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <Badge variant="secondary" className="mb-4 bg-white border" style={{color: SUB}}>에어컨/가전 현장방문</Badge>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-4" style={{color: SUB}}>
              지금 접수하면, <span style={{color: ACCENT}}>오늘 방문</span>
            </h1>
            <p className="text-neutral-600 text-lg md:text-xl mb-6">
              정찰제 · 빠른 배정 · 작업 사진/서명 공유로 투명한 케어 경험을 제공합니다.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" onClick={() => setShowForm(true)} className="rounded-2xl px-6 py-6 text-base" style={{background: ACCENT}}>즉시 접수하기</Button>
              <Button size="lg" variant="outline" className="rounded-2xl px-6 py-6 text-base">
                <Phone className="w-4 h-4 mr-2"/>전화문의
              </Button>
            </div>
            <div className="flex items-center gap-4 mt-6 text-sm text-neutral-600">
              <div className="flex items-center gap-2"><Clock className="w-4 h-4"/> 20:00~08:00 야간 +1만원</div>
              <div className="flex items-center gap-2"><CreditCard className="w-4 h-4"/> 카드/현장결제 가능</div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl shadow-xl bg-white border grid place-items-center">
              <div className="grid grid-cols-3 gap-3 p-6 w-full">
                {[
                  {icon: Thermometer, label: "점검"},
                  {icon: Gauge, label: "가스충전"},
                  {icon: Wrench, label: "수리"},
                  {icon: CheckCircle2, label: "케어서비스"},
                  {icon: MapPin, label: "전지역 방문"},
                  {icon: CreditCard, label: "간편결제"},
                ].map((it, i) => (
                  <Card key={i} className="rounded-2xl hover:shadow-md transition">
                    <CardContent className="p-4 flex flex-col items-center justify-center text-center">
                      <it.icon className="w-6 h-6 mb-2" style={{color: ACCENT}}/>
                      <div className="text-sm font-medium" style={{color: SUB}}>{it.label}</div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Cards */}
      <section id="services" className="max-w-6xl mx-auto px-4 py-14">
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-2" style={{color: SUB}}>핵심 서비스</h2>
          <p className="text-neutral-600">에어컨을 중심으로 가전 전반 현장 방문 서비스를 제공합니다.</p>
        </div>
        <div className="grid md:grid-cols-4 gap-4">
          {[
            {title:"에어컨 점검", desc:"누수/냉방저하 점검", price:"출장비 포함"},
            {title:"가스충전", desc:"R32/R410a 등", price:"규격별 별도"},
            {title:"고장 수리", desc:"부품 교체/수리", price:"자재비 포함 정찰"},
            {title:"가전 케어", desc:"청소/분해 점검", price:"항목별 안내"},
          ].map((s, i)=> (
            <Card key={i} className="rounded-2xl border-neutral-200">
              <CardHeader>
                <CardTitle className="text-lg" style={{color: SUB}}>{s.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-neutral-600 mb-3">{s.desc}</p>
                <div className="text-sm font-semibold" style={{color: ACCENT}}>{s.price}</div>
                <Button onClick={()=>setShowForm(true)} className="mt-4 w-full rounded-xl" style={{background: ACCENT}}>바로 접수</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Pricing / Policy */}
      <section id="pricing" className="bg-white border-t">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle style={{color: SUB}}>기본 정책</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-neutral-700 space-y-2">
                <p>출장비 <b>30,000원</b></p>
                <p>야간/주말 <b>+10,000원</b> (야간 20:00~08:00)</p>
                <p>공임 없음(자재비 포함 정찰제)</p>
                <p>기사 출발 전 취소 무료</p>
              </CardContent>
            </Card>
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle style={{color: SUB}}>방문 가능 지역</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-neutral-700">
                인천 / 부천 / 광명 / 김포 / 일산 / 용인 / 수원 / 안양
              </CardContent>
            </Card>
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle style={{color: SUB}}>빠른 배정 프로세스</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-neutral-700">
                접수 → 지역 기사 자동배정 → 도착예정 알림톡 → 작업 사진/서명 공유 → 결제/영수증
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="max-w-6xl mx-auto px-4 py-14">
        <div className="mb-8 flex items-center gap-3">
          <h2 className="text-2xl md:text-3xl font-bold" style={{color: SUB}}>고객 후기</h2>
          <div className="flex items-center text-neutral-600"><Star className="w-5 h-5 mr-1"/>4.9/5.0</div>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {Array.from({length:3}).map((_,i)=> (
            <Card key={i} className="rounded-2xl">
              <CardContent className="p-5 text-sm text-neutral-700">
                "예약 후 바로 연락주셔서 당일 방문 받았어요. 작업 사진도 보내줘서 믿음이 갔습니다."
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-white border-t">
        <div className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-xl font-bold mb-4" style={{color: SUB}}>자주 묻는 질문</h3>
            <ul className="space-y-3 text-sm text-neutral-700">
              <li><b>결제는 어떻게 하나요?</b><br/>현장 카드/계좌, 링크결제를 지원할 예정입니다.</li>
              <li><b>A/S 보증은?</b><br/>수리 항목은 3~6개월(항목별 상이) 보증을 제공합니다.</li>
              <li><b>취소/변경 규정은?</b><br/>기사 출발 전에는 무료 취소/변경 가능합니다.</li>
            </ul>
          </div>
          <div className="rounded-2xl border p-6">
            <div className="text-sm text-neutral-600 mb-3">빠른 상담이 필요하신가요?</div>
            <Button className="w-full rounded-xl mb-3" style={{background: ACCENT}}>
              카카오 1:1 문의 열기 <ArrowRight className="w-4 h-4 ml-1"/>
            </Button>
            <div className="text-xs text-neutral-500">운영시간: 09:00~18:00(평일)</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t">
        <div className="max-w-6xl mx-auto px-4 py-10 text-sm text-neutral-600 grid md:grid-cols-2 gap-6">
          <div>
            <div className="font-semibold mb-2" style={{color: SUB}}>LN Service</div>
            <div>사업자정보 · 영업시간 · 연락처</div>
            <div className="mt-2 flex items-center gap-2"><MapPin className="w-4 h-4"/>서울시 강서구 마곡중앙 4로 22 B동 703호</div>
          </div>
          <div className="md:text-right">© {new Date().getFullYear()} LN Service. All rights reserved.</div>
        </div>
      </footer>

      {/* Lead Form Drawer (Simple) */}
      {showForm && (
        <div className="fixed inset-0 z-50 grid place-items-end bg-black/30" onClick={()=>setShowForm(false)}>
          <div className="w-full max-w-lg bg-white rounded-t-3xl shadow-xl p-6" onClick={e=>e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold" style={{color: SUB}}>현장 방문 접수</h3>
              <button className="text-neutral-500" onClick={()=>setShowForm(false)}>닫기</button>
            </div>
            <form className="grid grid-cols-1 gap-4">
              <Input placeholder="고객명*" required />
              <Input placeholder="휴대폰*" required />
              <Input placeholder="주소* (동/호 포함)" required />
              <div className="grid grid-cols-2 gap-3">
                <Input placeholder="기기종류(에어컨 등)" />
                <Input placeholder="브랜드/모델" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <select className="border rounded-md h-10 px-3 text-sm">
                  <option>서비스 선택*</option>
                  <option>점검</option>
                  <option>가스충전</option>
                  <option>수리</option>
                  <option>가전 케어</option>
                </select>
                <select className="border rounded-md h-10 px-3 text-sm">
                  <option>희망 시간대</option>
                  <option>오전</option>
                  <option>오후</option>
                  <option>야간</option>
                </select>
              </div>
              <Textarea placeholder="증상/요청사항" rows={4} />
              <div className="flex items-center gap-2 text-xs text-neutral-600">
                <input type="checkbox" />
                <span>개인정보 수집·이용에 동의합니다.</span>
              </div>
              <Button type="button" className="h-12 rounded-xl" style={{background: ACCENT}}>접수하기</Button>
              <div className="text-xs text-neutral-500">※ 제출 시 접수번호가 생성되고, 안내 문자(알림톡)가 발송됩니다.</div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
