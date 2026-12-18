import type { ReactNode } from "react";
import Image from "next/image";
import { ContactForm } from "./components/ContactForm";
import { PreservedWorksSection } from "./components/PreservedWorksSection";

export default function Home() {
  return (
    <div className="size-full bg-white text-neutral-900">
      {/* Hero Section */}
      <section className="relative flex min-h-screen items-center justify-center py-20 md:py-24">
        <Image
          src="/hero.jpg"
          alt="Documentary Hero"
          fill
          priority
          className="object-cover scale-105"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 mx-auto w-full max-w-2xl px-5 text-center text-white sm:px-6 md:max-w-3xl lg:max-w-4xl">
          <h1
            className="mb-5 text-4xl tracking-wide sm:text-5xl sm:tracking-wider md:mb-6 md:text-7xl md:tracking-wide lg:text-8xl lg:tracking-wide"
            style={{ fontWeight: 300 }}
          >
            残すということ
          </h1>
          <p
            className="mb-5 text-xl leading-[1.9] tracking-wide md:mb-6 md:text-3xl md:leading-relaxed"
            style={{ fontWeight: 300 }}
          >
            人は、何を未来に残して生きるのか。
          </p>
          <p
            className="mx-auto mb-6 max-w-md text-base leading-[1.95] text-white/90 md:mb-8 md:max-w-lg md:text-lg"
            style={{ fontWeight: 300 }}
          >
            これは、ただの映画上映ではなく、何を大切に生きていくのかを見つめる時間です。
          </p>
          <p className="mb-8 text-lg tracking-widest opacity-90 md:mb-10 md:text-xl">
            DOCUMENTARY FILM / COMPLETED
          </p>

          <div className="rounded-2xl border-2 border-white/40 bg-white/95 px-5 py-9 text-neutral-900 shadow-xl backdrop-blur-sm sm:px-8 sm:py-10">
            <p className="mb-3 inline-block rounded-full bg-neutral-900 px-4 py-1.5 text-sm font-medium tracking-widest text-white md:text-base">
              次回上映会
            </p>
            <p className="mb-2 text-lg font-medium tracking-wide text-neutral-600 md:text-xl">
              ドキュメンタリー映画『残すということ』
            </p>
            <p className="mb-6 text-2xl font-semibold leading-snug text-neutral-900 md:text-3xl">
              2027年4月17日（土）17:00〜
            </p>
            <div className="mb-8 space-y-2 text-left sm:text-center">
              <p className="text-lg font-medium text-neutral-800 md:text-xl">
                徳島県吉野川市鴨島町
              </p>
              <p className="text-lg font-medium text-neutral-800 md:text-xl">
                上映＋1ドリンク 2,000円
              </p>
              <p className="text-base leading-[1.95] text-neutral-700 md:text-lg">
                交流会（任意参加）：＋3,000円（予定・調整中）
              </p>
              <p className="text-base leading-[1.95] text-neutral-600 md:text-lg">
                会場の詳細・お申込み方法は順次お知らせいたします。
              </p>
            </div>
            <p className="mb-8 text-base leading-[1.95] text-neutral-700 md:text-lg">
              地域・施設などでの上映をご希望の方は、お気軽にお問い合わせください。
            </p>
            <div className="mx-auto grid w-full max-w-2xl gap-4 sm:grid-cols-2">
              <a
                href="#screening"
                className="inline-flex min-h-[3.75rem] w-full touch-manipulation items-center justify-center rounded-full border-2 border-neutral-900 bg-white px-6 py-5 text-lg font-medium tracking-wide text-neutral-900 transition-[transform,background-color] hover:bg-neutral-100 active:scale-[0.99] sm:min-h-[4rem] sm:text-xl"
              >
                詳しくはこちら！
              </a>
              <ApplyScreeningButton className="w-full" emphasis />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="mx-auto max-w-4xl px-6 py-28 md:py-32">
        <h2 className="mb-9 text-lg tracking-[0.2em] text-neutral-500 md:mb-14 md:text-xl">
          ABOUT
        </h2>
        <div
          className="space-y-7 text-lg leading-[2] text-neutral-800 md:space-y-8 md:text-xl md:leading-[2]"
          style={{ fontWeight: 300 }}
        >
          <p>祖父たちは川を整え、桜並木を植え、未来に風景を残した。</p>
          <p>
            本作は、地域に生きた人々の営みをたどりながら
            <br />
            「人はなぜ未来のために動くのか」を見つめるドキュメンタリー映画である。
          </p>
        </div>
      </section>

      {/* Audience Section */}
      <section className="mx-auto max-w-4xl border-t border-neutral-200 px-6 py-28 md:py-32">
        <h2 className="mb-9 text-lg tracking-[0.2em] text-neutral-500 md:mb-12 md:text-xl">
          こんな方に届けたい
        </h2>
        <ul
          className="list-none space-y-5 pl-0 text-lg leading-[2] text-neutral-800 md:space-y-4 md:text-xl"
          style={{ fontWeight: 300 }}
        >
          <li>・地域に残ってきた営みや文化に関心のある方</li>
          <li>・家族や先人から受け取ってきたものを見つめたい方</li>
          <li>・仕事や生き方の中で「何を残すか」を考えている方</li>
          <li>・静かに心に残る映画を観たい方</li>
        </ul>
      </section>

      {/* Director's Note Section */}
      <section className="mx-auto max-w-4xl border-t border-neutral-200 px-6 py-28 md:py-32">
        <h2 className="mb-9 text-lg tracking-[0.2em] text-neutral-500 md:mb-14 md:text-xl">
          DIRECTOR&apos;S NOTE
        </h2>
        <div
          className="space-y-7 text-lg leading-[2] text-neutral-800 md:space-y-8 md:text-xl md:leading-[2]"
          style={{ fontWeight: 300 }}
        >
          <p>
            祖父たちは、地域の未来を思い、川を整え、桜並木を植えた。
            その風景はいまも残り、春になると静かに人の心を動かしている。
          </p>
          <p>
            私はその話を聞いたとき、
            <br />
            「人は何を未来に残して生きるのか」という問いが心に残った。
          </p>
          <p>
            本作は、地域に生きた人々の営みをたどりながら、
            <br />
            見えているものだけでなく、受け継がれてきた想いや祈りにも光を当てていく。
          </p>
          <p>
            この映画が、過去と未来をつなぐ小さなきっかけになればと思っている。
          </p>
        </div>
      </section>

      {/* Screening overview + store tickets */}
      <section
        id="screening"
        className="border-t border-neutral-200 bg-neutral-50/80 px-6 py-28 md:py-32"
      >
        <div className="mx-auto max-w-4xl space-y-14">
          {/* ── 次回上映会（開催予定）: 白の明るいパネル ── */}
          <div className="rounded-2xl bg-white p-7 shadow-md ring-1 ring-neutral-900/10 md:p-10">
            <div className="mb-7 flex flex-wrap items-center gap-3">
              <span className="inline-block rounded-full bg-neutral-900 px-4 py-1.5 text-sm font-medium tracking-[0.2em] text-white md:text-base">
                開催予定
              </span>
              <h2 className="text-xl font-semibold tracking-wide text-neutral-900 md:text-2xl">
                次回上映会
              </h2>
            </div>
            <h3
              className="mb-2 text-xl font-medium text-neutral-800 md:text-2xl"
              style={{ fontWeight: 300 }}
            >
              ドキュメンタリー映画『残すということ』
            </h3>
            <p className="mb-6 text-2xl font-semibold tracking-wide text-neutral-900 md:text-3xl">
              吉野川市鴨島町 上映会
            </p>
            <div
              className="space-y-4 text-lg leading-[2] text-neutral-800 md:text-xl"
              style={{ fontWeight: 300 }}
            >
              <p className="text-neutral-700">
                地域おこし協力隊の水島歩夢さんにお声がけいただき、鴨島町での上映会を予定しています。
              </p>
              <InfoRow label="日時" value="2027年4月17日（土）17:00〜" />
              <InfoRow label="会場" value="徳島県吉野川市鴨島町（詳細は後日ご案内）" />
              <InfoRow label="上映チケット" value="2,000円（1ドリンク付き）" />
              <InfoRow label="交流会（任意参加）" value="＋3,000円（予定・調整中）" />
              <p className="text-neutral-700">
                会場の詳細・お申込み方法・交流会の詳細は順次お知らせいたします。
              </p>
              <p className="text-neutral-700">
                地域・施設などでの上映をご希望の方は、お気軽にお問い合わせください。
              </p>
            </div>

            {/* 鴨島町上映会のストーリー */}
            <div className="mt-10 space-y-10 border-t border-neutral-200 pt-10 md:mt-12 md:space-y-12 md:pt-12">
              <div className="space-y-5">
                <h4 className="text-xl font-semibold leading-relaxed tracking-wide text-neutral-900 md:text-2xl">
                  残されてきた場所で、残すことを考える。
                </h4>
                <figure>
                  <Image
                    src="/kamojima-kominka-illustration.webp"
                    alt="畳と障子、古い梁のある日本の古民家のイメージ"
                    width={1440}
                    height={810}
                    sizes="(max-width: 768px) 90vw, 820px"
                    className="h-auto w-full rounded-sm"
                  />
                  <figcaption className="mt-2 text-xs leading-relaxed text-neutral-500 md:text-sm">
                    ※画像はイメージです。
                  </figcaption>
                </figure>
                <div className="space-y-4 text-lg leading-[2] text-neutral-700 md:text-xl" style={{ fontWeight: 300 }}>
                  <p>今回の上映会の舞台は、鴨島町にある一軒の古民家です。</p>
                  <p>
                    かつて空き家だったこの家は、大家さんが大切に管理を続けてきたことで、今も人が暮らせる場所として残っています。
                  </p>
                  <p>
                    現在は、地域おこしに携わる若い世代が、昔ながらの面影を大切にしながら、新たな暮らしの場として手を加えています。
                  </p>
                </div>
              </div>
              <div className="space-y-5">
                <h4 className="text-xl font-semibold leading-relaxed tracking-wide text-neutral-900 md:text-2xl">
                  一杯の梅酒にも、残すという想いを。
                </h4>
                <figure>
                  <Image
                    src="/kamojima-umeshu-illustration.webp"
                    alt="青梅と琥珀色の梅酒、木のテーブルのイメージ"
                    width={1440}
                    height={810}
                    sizes="(max-width: 768px) 90vw, 820px"
                    className="h-auto w-full rounded-sm"
                  />
                  <figcaption className="mt-2 text-xs leading-relaxed text-neutral-500 md:text-sm">
                    ※画像はイメージです。
                  </figcaption>
                </figure>
                <div className="space-y-4 text-lg leading-[2] text-neutral-700 md:text-xl" style={{ fontWeight: 300 }}>
                  <p>
                    今回の上映会では、地域で梅酒づくりに取り組む方の梅酒を味わっていただく予定です。
                  </p>
                  <p>
                    映画を通してだけでなく、実際に地域で受け継がれているものや、未来へつなごうとしている人の営みにも触れていただきたい。
                  </p>
                  <p>そんな想いから、ワンドリンク付きの上映会を企画しています。</p>
                </div>
              </div>
              <div className="space-y-5">
                <h4 className="text-xl font-semibold leading-relaxed tracking-wide text-neutral-900 md:text-2xl">
                  それぞれの「残すということ」。
                </h4>
                <div className="space-y-4 text-lg leading-[2] text-neutral-700 md:text-xl" style={{ fontWeight: 300 }}>
                  <p>
                    映画を観たあとには、参加者同士で食事を楽しみながら、それぞれの想いや経験を語り合える時間も設ける予定です。
                  </p>
                  <p>古民家、梅酒、食、文化、人の想い。</p>
                  <p>
                    残すということは、昔のものをそのまま守ることだけではなく、受け継いだものを今の時代に活かし、未来へと手渡していくことなのかもしれません。
                  </p>
                  <p>そんなことを一緒に感じ、考える上映会になればと思っています。</p>
                </div>
              </div>
            </div>
          </div>

          {/* ── 海陽町上映会（上映済み・開催レポート）: 落ち着いたグレーのパネル ── */}
          <div className="space-y-10 rounded-2xl bg-neutral-100 p-7 ring-1 ring-neutral-900/[0.06] md:p-10">
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-3">
                <span className="inline-block rounded-full border border-neutral-400 px-4 py-1.5 text-sm font-medium tracking-[0.2em] text-neutral-500 md:text-base">
                  上映済み
                </span>
                <h2 className="text-xl font-semibold tracking-wide text-neutral-700 md:text-2xl">
                  海陽町上映会 開催レポート
                </h2>
              </div>
              <p
                className="text-base tracking-wide text-neutral-500 md:text-lg"
                style={{ fontWeight: 300 }}
              >
                2026年7月18日（土）開催。NPO法人あったかいようにて上映しました。
              </p>
            </div>

            <div className="rounded-sm border border-neutral-200 bg-white px-6 py-7 text-center md:px-8 md:py-8">
              <p className="text-xl font-semibold tracking-wide text-neutral-900 md:text-2xl">
                開催御礼
              </p>
              <p className="mt-3 text-lg leading-[2] text-neutral-700 md:text-xl">
                ご来場・ご協力いただいた皆さま、本当にありがとうございました。
              </p>
            </div>

            <div
              className="space-y-4 text-lg leading-[2] text-neutral-800 md:text-xl"
              style={{ fontWeight: 300 }}
            >
              <p>
                <span className="font-semibold text-neutral-900">日時：</span>
                <span className="font-medium text-neutral-900">
                  2026年7月18日（土）16:00〜18:00
                </span>
              </p>
              <p>
                <span className="font-semibold text-neutral-900">会場：</span>
                <span className="mt-1 block font-medium text-neutral-900">
                  NPO法人あったかいよう
                </span>
                <span className="mt-1 block text-neutral-700">
                  徳島県海部郡海陽町奥浦字堤ノ外32
                </span>
              </p>
              <p className="text-neutral-700">
                上映後のアフタートークでは、それぞれの立場から「残すということ」について想いを語り合う、温かく熱のある時間となりました。
              </p>
            </div>

            <figure>
              <img
                src="/kaiyo-screening-group.png"
                alt="海陽町上映会後の集合写真"
                className="w-full rounded-sm object-cover object-center"
                loading="lazy"
                decoding="async"
              />
              <figcaption
                className="mt-3 text-center text-base tracking-wide text-neutral-400 md:text-lg"
                style={{ fontWeight: 300 }}
              >
                海陽町上映会後の集合写真
              </figcaption>
            </figure>
          </div>

          {/* ── 勝浦町上映会（上映済み・開催レポート）: 落ち着いたグレーのパネル ── */}
          <div className="space-y-14 rounded-2xl bg-neutral-100 p-7 ring-1 ring-neutral-900/[0.06] md:p-10">
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-3">
              <span className="inline-block rounded-full border border-neutral-400 px-4 py-1.5 text-sm font-medium tracking-[0.2em] text-neutral-500 md:text-base">
                上映済み
              </span>
              <h2 className="text-xl font-semibold tracking-wide text-neutral-700 md:text-2xl">
                勝浦町上映会 開催レポート
              </h2>
            </div>
            <p
              className="text-base tracking-wide text-neutral-500 md:text-lg"
              style={{ fontWeight: 300 }}
            >
              2026年5月30日（土）開催。ここからは、終了した勝浦町上映会のレポートです。
            </p>
          </div>

          <div>
            <h2 className="mb-9 text-lg tracking-[0.2em] text-neutral-500 md:mb-12 md:text-xl">
              上映会概要
            </h2>
            <div className="mb-10 rounded-sm border border-neutral-200 bg-white px-6 py-7 text-center md:px-8 md:py-8">
              <p className="text-xl font-semibold tracking-wide text-neutral-900 md:text-2xl">
                満員御礼
              </p>
              <p className="mt-3 text-lg leading-[2] text-neutral-700 md:text-xl">
                118人のご来場、誠にありがとうございました！
              </p>
            </div>
            <div
              className="space-y-6 text-lg leading-[2] text-neutral-800 md:text-xl"
              style={{ fontWeight: 300 }}
            >
              <p>
                <span className="font-semibold text-neutral-900">日時：</span>
                <span className="font-medium text-neutral-900">
                  2026年5月30日（土）14:00〜
                </span>
              </p>
              <p>
                <span className="font-semibold text-neutral-900">会場：</span>
                <span className="mt-1 block font-medium text-neutral-900">
                  勝浦町人形文化交流館
                </span>
                <span className="mt-1 block text-neutral-700">
                  徳島県勝浦町生名月ノ瀬35-1
                </span>
              </p>
              <p>
                <span className="font-semibold text-neutral-900">参加費：</span>
                <span className="font-medium text-neutral-900">1,500円</span>
              </p>
              <p>
                <span className="font-semibold text-neutral-900">
                  お支払い方法：
                </span>
                <span className="font-medium text-neutral-900">
                  当日現金払い／事前決済
                </span>
              </p>
              <p className="text-neutral-700">
                ドキュメンタリー映画上映、上映後トークを実施しました。
              </p>
            </div>
          </div>

          <div className="border-t border-neutral-200 pt-14">
            <h3 className="mb-6 text-xl font-medium tracking-wide text-neutral-400 line-through decoration-double md:text-2xl">
              店頭チケットのご案内
            </h3>
            <div
              className="space-y-4 text-lg leading-[2] text-neutral-400 line-through decoration-double md:text-xl"
              style={{ fontWeight: 300 }}
            >
              <p>店頭でもチケットをお求めいただけます。</p>
              <p>
                お近くの方は、勝浦町内の居酒屋「咲楽」でもご案内予定です。
              </p>
              <p>スマホ操作が苦手な方も、お気軽にご利用ください。</p>
            </div>
            <p className="mt-4 text-base text-neutral-500 md:text-lg">
              ※こちらは勝浦町上映会限定の店頭販売のため、受付を終了しました。
            </p>
          </div>

          <div className="border-t border-neutral-200 pt-14">
            <p className="mb-2 text-sm font-medium tracking-[0.2em] text-neutral-400 md:text-base">
              勝浦町上映会
            </p>
            <h3 className="mb-6 text-xl font-medium tracking-wide text-neutral-900 md:text-2xl">
              当日の上映会の司会
            </h3>
            <p
              className="mb-10 text-lg leading-[2] text-neutral-800 md:text-xl"
              style={{ fontWeight: 300 }}
            >
              5月30日開催の勝浦町上映会では、
              <br />
              同級生であり、フリーアナウンサーとして活動している松本 由里子さんに司会を務めていただきました。
            </p>
            <div className="flex flex-col gap-10 md:flex-row md:items-start md:gap-12">
              <div className="mx-auto w-full max-w-xs shrink-0 md:mx-0">
                <img
                  src="/mc-matsumoto-yuriko.png"
                  alt="フリーアナウンサー 松本由里子さん"
                  className="aspect-[3/4] w-full rounded-sm object-cover object-center"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div
                className="min-w-0 space-y-5 text-lg leading-[2] text-neutral-800 md:text-xl"
                style={{ fontWeight: 300 }}
              >
                <div>
                  <p className="text-xl font-medium text-neutral-900 md:text-2xl">
                    松本由里子さん
                  </p>
                  <p className="mt-1 text-neutral-600">フリーアナウンサー</p>
                </div>
                <p>
                  短期大学卒業後、テレビリポーターとして四国放送やケーブルテレビの情報番組に出演。
                </p>
                <p>
                  コンサート、式典、イベント等の司会を務め、最近では岩脇桜まつり、阿南の夏祭り、アミコドーム阿波おどりフェスタのMCを担当。
                </p>
                <p>
                  勝浦町では、Standup！企画 パリ五輪女子バスケ予選「日本 vs
                  ドイツ戦」パブリックビューイング会場MCも務める。
                </p>
                <p>現在は自身のYouTubeも更新中。</p>
              </div>
            </div>
          </div>

          <div className="border-t border-neutral-200 pt-14">
            <p className="mb-2 text-sm font-medium tracking-[0.2em] text-neutral-400 md:text-base">
              勝浦町上映会
            </p>
            <h3 className="mb-6 text-xl font-medium tracking-wide text-neutral-900 md:text-2xl">
              やっこ連の参加
            </h3>
            <p
              className="mb-10 text-lg leading-[2] text-neutral-800 md:text-xl"
              style={{ fontWeight: 300 }}
            >
              勝浦町のやっこ連の皆さんに、ラストを飾っていただきました！
            </p>
            <img
              src="/yakkoren.jpg"
              alt="勝浦町 やっこ連の阿波おどり"
              className="w-full max-w-3xl rounded-sm object-cover object-center"
              loading="lazy"
              decoding="async"
            />
          </div>
          </div>
        </div>
      </section>

      {/* Post-screening impressions */}
      <section className="border-t border-neutral-200 bg-neutral-50/40 px-6 py-28 md:py-36">
        <div className="mx-auto max-w-3xl">
          <h2
            className="mb-14 text-center text-lg tracking-[0.2em] text-neutral-400 md:mb-20 md:text-xl"
            style={{ fontWeight: 300 }}
          >
            上映後に届いた感想
          </h2>
          <div
            className="mb-16 space-y-8 text-center text-lg leading-[2.1] text-neutral-600 md:mb-20 md:text-xl md:leading-[2.2]"
            style={{ fontWeight: 300 }}
          >
            <p>
              勝浦町での上映後、作品を観てくださった方から、ありがたい感想をいただきました。
            </p>
            <p>
              すべての人に同じように届く作品ではないかもしれません。
              <br />
              けれど、必要な人の心には、確かに届いた。
            </p>
            <p>そのことを感じさせていただける言葉でした。</p>
          </div>
          <div className="space-y-14 md:space-y-16">
            <blockquote
              className="border-l border-neutral-300/80 py-1 pl-8 md:pl-10"
              style={{ fontWeight: 300 }}
            >
              <p className="text-lg leading-[2.15] text-neutral-700 md:text-xl md:leading-[2.25]">
                1人1人取り組んでいることは異なるものの、根底にある思いは同じであることがとても伝わってきて、「残すこと」について改めて考えることのできる大変有意義な時間となりました。
              </p>
              <footer className="mt-5 text-base tracking-wide text-neutral-400 md:text-lg">
                20代 / 女性
              </footer>
            </blockquote>
            <blockquote
              className="border-l border-neutral-300/80 py-1 pl-8 md:pl-10"
              style={{ fontWeight: 300 }}
            >
              <div className="space-y-6 text-lg leading-[2.15] text-neutral-700 md:space-y-7 md:text-xl md:leading-[2.25]">
                <p>
                  先人たちの想いを受け継ぐこと。
                  <br />
                  そして、次の世代に残すこと…。
                </p>
                <p>
                  昨日は、勝浦町出身の監督・山本晃大さんの作品「残すということ」を観てきました。
                </p>
                <p>
                  ドキュメンタリー映画でしたが、地元・勝浦の名士の方々が語り部となって出演され、先人たちのさまざまな想いを次の世代に伝えるという内容でした。
                </p>
                <p>
                  河川や道路などのインフラ整備、豊かな自然を活かした桜並木などの景観づくり、また地場産業や地域信仰、さらには阿波おどりに代表される文化振興まで、多様な視点から「残すということ」への大切さが綴られました。
                </p>
                <p>
                  私がいちばん印象に残ったのは、「顔も知らない先人の方々の想いと、今を生きる私たちの想いがひとつになる瞬間がある」というコメント…。私も、阿波の歴史に興味があるため、そのコメントにとても強いシンパシーを感じました。
                </p>
                <p>
                  上映後のトークイベントや地元のやっこ連による阿波おどりも、すべてが「勝浦愛」にあふれた素晴らしい内容でした。
                </p>
              </div>
              <footer className="mt-7 text-base leading-relaxed tracking-wide text-neutral-400 md:mt-8 md:text-lg">
                竹島宣裕さん（丸福食堂 ３代目店主）
              </footer>
            </blockquote>
          </div>

          <div className="mt-20 space-y-16 md:mt-24 md:space-y-20">
            <figure>
              <img
                src="/post-screening-talk.png"
                alt="上映会後のトークイベントの様子"
                className="w-full rounded-sm object-cover object-center"
                loading="lazy"
                decoding="async"
              />
              <figcaption
                className="mt-4 text-center text-base tracking-wide text-neutral-400 md:text-lg"
                style={{ fontWeight: 300 }}
              >
                上映会後のトークの様子
              </figcaption>
            </figure>
            <figure>
              <img
                src="/post-screening-group.png"
                alt="上映会イベント後の集合写真"
                className="w-full rounded-sm object-cover object-center"
                loading="lazy"
                decoding="async"
              />
              <figcaption
                className="mt-4 text-center text-base tracking-wide text-neutral-400 md:text-lg"
                style={{ fontWeight: 300 }}
              >
                イベント後の集合写真
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Film Information Section */}
      <section className="mx-auto max-w-4xl border-t border-neutral-200 px-6 py-28 md:py-32">
        <h2 className="mb-9 text-lg tracking-[0.2em] text-neutral-500 md:mb-14 md:text-xl">
          FILM INFORMATION
        </h2>
        <div className="space-y-6 text-lg md:text-xl" style={{ fontWeight: 300 }}>
          <InfoRow label="作品名" value="残すということ" />
          <InfoRow label="監督" value="山本晃大" />
          <InfoRow label="製作" value="「残すということ」映画製作準備委員会" />
          <InfoRow label="製作会社" value="SPOTLIGHT FILMS（予定）" />
          <InfoRow label="撮影場所" value="徳島県勝浦郡勝浦町大字生名字神の木1-1" />
          <InfoRow label="製作状況" value="製作済み" />
        </div>
      </section>

      {/* Pamphlet download */}
      <section className="border-t border-neutral-200 bg-neutral-50/60 px-6 py-28 md:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-6 text-lg tracking-[0.2em] text-neutral-500 md:mb-8 md:text-xl">
            PAMPHLET
          </h2>
          <p
            className="mb-10 text-lg leading-[2] text-neutral-700 md:text-xl"
            style={{ fontWeight: 300 }}
          >
            パンフレットのデータダウンロードはこちらから
          </p>
          <a
            href="/pamphlet.pdf"
            download="残すということ_パンフレット.pdf"
            className="inline-flex min-h-[3.75rem] touch-manipulation items-center justify-center rounded-full bg-neutral-900 px-10 py-5 text-lg font-medium tracking-wide text-white shadow-[0_4px_18px_rgba(0,0,0,0.18)] ring-2 ring-neutral-900/20 transition-[transform,box-shadow,background-color] hover:bg-neutral-800 hover:shadow-[0_6px_22px_rgba(0,0,0,0.22)] active:scale-[0.99] md:min-h-[4rem] md:text-xl"
          >
            PDFをダウンロード
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-28 md:py-32">
        <h2 className="mb-8 text-lg tracking-[0.2em] text-neutral-500 md:mb-10 md:text-xl">
          VISUAL
        </h2>
        <p
          className="mb-12 text-lg leading-[2] text-neutral-700 md:text-xl"
          style={{ fontWeight: 300 }}
        >
          本作の舞台となる風景。
          <br />
          地域に残された景色と記憶を、少しずつ映像として記録している。
        </p>

        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <img
              src="/visual1.jpg"
              alt="勝浦の川と桜並木"
              className="w-full h-[420px] object-cover rounded-sm"
            />
            <p className="mt-3 text-lg leading-relaxed text-neutral-500 md:text-xl">
              勝浦の川沿いに続く桜並木
            </p>
          </div>

          <div>
            <img
              src="/visual2.jpg"
              alt="桜まつり準備"
              className="w-full h-[420px] object-cover object-[50%_30%] rounded-sm"
            />
            <p className="mt-3 text-lg leading-relaxed text-neutral-500 md:text-xl">
              桜まつりの準備が進む川辺
            </p>
          </div>

          <div>
            <img
              src="/visual3.jpg"
              alt="川に橋を作る作業"
              className="w-full h-[420px] object-cover rounded-sm"
            />
            <p className="mt-3 text-lg leading-relaxed text-neutral-500 md:text-xl">
              川に橋を設置する地域の人々
            </p>
          </div>

          <div>
            <img
              src="/visual4.jpg"
              alt="地域の作業風景"
              className="w-full h-[420px] object-cover rounded-sm"
            />
            <p className="mt-3 text-lg leading-relaxed text-neutral-500 md:text-xl">
              春の風景を支える手仕事
            </p>
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-md md:mt-20">
          <img
            src="/visual-sakura-matsuri.png"
            alt="桜まつりの川での舟行"
            className="w-full max-h-[min(70vh,720px)] rounded-sm object-cover"
          />
          <p className="mt-3 text-lg leading-relaxed text-neutral-500 md:text-xl">
            桜まつりスタート
          </p>
        </div>
      </section>

      <PreservedWorksSection />

      {/* News Section */}
      <section className="mx-auto max-w-4xl border-t border-neutral-200 px-6 py-28 md:py-32">
        <h2 className="mb-9 text-lg tracking-[0.2em] text-neutral-500 md:mb-14 md:text-xl">
          NEWS
        </h2>
        <div className="relative" style={{ fontWeight: 300 }}>
          <NewsRow date="2026.12" isLatest>
            <div className="space-y-4">
              <p className="mb-4">鴨島町での上映会を予定しています</p>
              <p className="text-lg leading-relaxed text-neutral-700">
                2027年4月17日（土）17:00より、徳島県吉野川市鴨島町にて上映会を予定しています。
                上映チケットは1ドリンク付き2,000円。上映後の交流会は任意参加で、参加費は＋3,000円を予定しています（調整中）。
              </p>
              <p className="text-lg leading-relaxed text-neutral-700">
                会場の詳細・お申込み方法は順次お知らせいたします。
              </p>
              <a href="#screening" className="inline-block font-medium text-neutral-900 underline underline-offset-4">
                上映会の詳細
              </a>
            </div>
          </NewsRow>
          <NewsRow date="2026.07">
            <div className="space-y-6">
              <p className="mb-4">海陽町上映会を開催しました</p>
              <div className="space-y-4 text-lg leading-relaxed text-neutral-700 md:text-xl">
                <p>
                  2026年7月18日、NPO法人あったかいようにて、映画『残すということ』の上映会を開催しました。
                </p>
                <p>
                  上映後のアフタートークでは、それぞれの立場から「残すということ」について想いを語り合う、温かく熱のある時間となりました。
                </p>
                <p>
                  ご来場・ご協力いただいた皆さま、本当にありがとうございました。
                </p>
                <p>
                  掲載時点では、次回は勝浦町の老人ホーム（利用者様対象）での開催を予定していました。
                  <br />
                  地域・施設などでの上映をご希望の方は、お気軽にお問い合わせください。
                </p>
              </div>
              <figure className="pt-2">
                <img
                  src="/kaiyo-screening-group.png"
                  alt="海陽町上映会後の集合写真"
                  className="w-full rounded-sm object-cover object-center"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption className="mt-3 text-base tracking-wide text-neutral-400 md:text-lg">
                  海陽町上映会（NPO法人あったかいよう）
                </figcaption>
              </figure>
            </div>
          </NewsRow>
          <NewsRow date="2026.06">
            <div className="space-y-4">
              <p className="mb-4">海陽町上映会が決定しました</p>
              <p className="text-lg leading-relaxed text-neutral-700">
                2026年7月18日（土）16:00〜18:00、NPO法人あったかいよう（徳島県海部郡海陽町奥浦字堤ノ外32）にて上映会を開催します。詳細は順次お知らせいたします。
              </p>
            </div>
          </NewsRow>
          <NewsRow date="2026.05">
            <div className="space-y-8">
              <div>
                <p className="mb-4">勝浦町の、やっこ連の参加決定！</p>
                <p className="text-lg leading-relaxed text-neutral-700">
                  ラストを飾っていただきます！
                </p>
              </div>
              <div>
                <p className="mb-4">当日の上映会の司会が決定！</p>
                <p className="text-lg leading-relaxed text-neutral-700">
                  5月30日開催の映画上映会では、同級生であり、フリーアナウンサーとして活動している松本 由里子さんに司会をお願いする予定です。
                </p>
              </div>
              <p>映画製作準備委員会を設立予定</p>
            </div>
          </NewsRow>
          <NewsRow date="2026.04">
            <div className="space-y-8">
              <div>
                <p className="mb-4">4月7日 インタビュー撮影</p>
                <ul className="list-none space-y-3 pl-0 text-lg leading-relaxed text-neutral-700 md:text-xl">
                  <li>・中津峰山如意輪寺 住職：山田 弘乘さま</li>
                </ul>
              </div>
              <div>
                <p className="mb-4">4月15日 インタビュー撮影</p>
                <ul className="list-none space-y-3 pl-0 text-lg leading-relaxed text-neutral-700 md:text-xl">
                  <li>
                    ・一般社団法人 かみかつ森林環境公社
                    <br />
                    <span className="inline-block pl-[1.1em]">
                      代表理事：西 利一さま
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </NewsRow>
          <NewsRow date="2026.03">
            <p className="mb-4">インタビュー撮影開始</p>
            <ul className="list-none space-y-3 pl-0 text-lg leading-relaxed text-neutral-700 md:text-xl">
              <li>・司法書士 ：山本達夫さま</li>
              <li>
                ・株式会社一鴻 代表取締役/
                <br />
                <span className="inline-block pl-[1.1em]">
                  阿波おどり未来へつなぐ実行委員長：庄野 浩司さま
                </span>
              </li>
              <li>・株式会社ナカテツ 専務取締役：笠井 武さま</li>
            </ul>
          </NewsRow>
        </div>
      </section>

      {/* Interview — 常に2列で下へ積み上がる。16:9 + object-cover で横の黒帯を切り、枠を塗りつぶす */}
      <section className="mx-auto max-w-5xl border-t border-neutral-200 px-6 py-28 md:py-32">
        <h2 className="mb-9 text-lg tracking-[0.2em] text-neutral-500 md:mb-14 md:text-xl">
          INTERVIEW
        </h2>
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-12">
          {/* 並び: 左上=3 / 右上=2 / 左下=1 / 右下=4 / その次=5 */}
          <InterviewPhoto src="/interview3.png" alt="インタビューの様子 3" />
          <InterviewPhoto src="/interview2.png" alt="インタビューの様子 2" />
          <InterviewPhoto src="/interview1.png" alt="インタビューの様子 1" />
          <InterviewPhoto
            src="/interview4.png"
            alt="中津峰山如意輪寺 住職 山田弘乘さまのインタビュー"
          />
          <InterviewPhoto
            src="/interview5.png"
            alt="一般社団法人 かみかつ森林環境公社 代表理事 西 利一さまのインタビュー"
          />
        </div>
      </section>

      {/* Support Section */}
      <section className="mx-auto max-w-4xl border-t border-neutral-200 px-6 py-28 md:py-32">
        <h2 className="mb-9 text-lg tracking-[0.2em] text-neutral-500 md:mb-14 md:text-xl">
          SUPPORT
        </h2>
        <div
          className="space-y-7 text-lg leading-[2] text-neutral-800 md:space-y-8 md:text-xl"
          style={{ fontWeight: 300 }}
        >
          <p>
            この映画は、
            <br />
            地域の記憶と未来をつなぐ試みとして制作されています。
          </p>
          <p>応援してくださる方を募集しています。</p>
          <ul className="ml-6 space-y-3">
            <li>・個人支援</li>
            <li>・協賛</li>
            <li>・スポンサー</li>
          </ul>
          <div className="space-y-4 text-neutral-700">
            <p>個人の方からも、活動へのご協賛を受け付けています。</p>
            <p>
              いただいたご支援は、上映会運営費、ゲスト謝礼、今後の映像制作・上映活動に大切に活用させていただきます。
            </p>
            <p>
              すでに個人協賛をいただいております。匿名希望のためお名前は伏せさせていただきますが、心より感謝申し上げます。
            </p>
          </div>
          <p>詳細はお問い合わせください。</p>
        </div>
      </section>

      <section
        id="contact"
        className="mx-auto max-w-4xl scroll-mt-6 border-t border-neutral-200 px-6 py-28 md:py-32"
      >
        <h2 className="mb-7 text-lg tracking-[0.2em] text-neutral-500 md:mb-9 md:text-xl">
          上映会のお問い合わせ
        </h2>
        <p
          className="mb-5 max-w-2xl text-lg leading-[2] text-neutral-700 md:text-xl"
          style={{ fontWeight: 300 }}
        >
          地域・施設などでの上映をご希望の方、ご不明点のある方は、こちらからお問い合わせください。
        </p>
        <p
          className="mb-12 max-w-2xl text-base leading-[2] text-neutral-600 md:text-lg"
          style={{ fontWeight: 300 }}
        >
          次回は2027年4月17日（土）17:00より、吉野川市鴨島町での上映を予定しています。
          <br />
          会場の詳細・お申込み方法は決まり次第お知らせいたします。ご質問は下記フォームからお問い合わせください。
        </p>
        <ContactForm />
      </section>

      {/* FAQ */}
      <section className="border-t border-neutral-200 bg-neutral-50/50 px-6 py-28 md:py-32">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-9 text-lg tracking-[0.2em] text-neutral-500 md:mb-12 md:text-xl">
            よくあるご質問
          </h2>
          <dl className="space-y-9 md:space-y-10">
            <FaqItem
              q="ひとりでも参加できますか？"
              a="はい、おひとりで参加される方もいらっしゃいます。安心してお越しください。"
            />
            <FaqItem
              q="当日参加はできますか？"
              a="次回上映会の当日参加・お申込み方法については、詳細が決まり次第お知らせいたします。"
            />
            <FaqItem
              q="駐車場はありますか？"
              a="次回上映会の駐車場については、会場の詳細とあわせてお知らせいたします。"
            />
            <FaqItem
              q="スマホが苦手でも申し込めますか？"
              a="次回上映会のお申込み方法は、詳細が決まり次第お知らせいたします。"
            />
          </dl>
        </div>
      </section>

      {/* Closing CTA（3箇所目：ページ下部） */}
      <section className="border-t border-neutral-200 px-6 py-28 md:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <p
            className="mb-6 text-lg leading-[2.05] text-neutral-800 md:text-xl md:leading-[2.05]"
            style={{ fontWeight: 300 }}
          >
            映画を観る時間にとどまらず、未来へ何を残していくのかを感じ、考える時間になればと思っています。
          </p>
          <p
            className="mb-10 text-lg leading-[2.05] text-neutral-800 md:mb-12 md:text-xl md:leading-[2.05]"
            style={{ fontWeight: 300 }}
          >
            受け取ってきたものに、あらためて光を当てる時間。
            <br />
            この映画が、あなた自身の「残すということ」を見つめるきっかけになれば嬉しいです。
          </p>
          <p className="mb-5 text-lg font-medium text-neutral-800 md:text-xl">
            上映についてのお問い合わせはこちら
          </p>
          <ApplyScreeningButton emphasis />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-200 px-6 py-14 text-center text-lg text-neutral-500 md:py-16 md:text-xl">
        <p>© 2026 「残すということ」映画製作準備委員会</p>
      </footer>
    </div>
  );
}

function InterviewPhoto({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="aspect-video w-full overflow-hidden rounded-sm bg-neutral-900">
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover object-center"
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}

function ApplyScreeningButton({
  className = "",
  emphasis = false,
}: {
  className?: string;
  emphasis?: boolean;
}) {
  return (
    <a
      href="#contact"
      className={
        "inline-flex min-h-[3.75rem] w-full max-w-md touch-manipulation items-center justify-center " +
        "rounded-full bg-neutral-900 px-8 py-5 text-lg font-medium tracking-wide text-white " +
        "shadow-[0_4px_18px_rgba(0,0,0,0.18)] ring-2 ring-neutral-900/20 transition-[transform,box-shadow,background-color] " +
        "hover:bg-neutral-800 hover:shadow-[0_6px_22px_rgba(0,0,0,0.22)] active:scale-[0.99] sm:mx-auto " +
        (emphasis
          ? "sm:min-h-[4rem] sm:px-10 sm:text-xl sm:ring-neutral-800/25 "
          : "") +
        className
      }
    >
      お問い合わせ
    </a>
  );
}

function FaqItem({ q, a }: { q: string; a: ReactNode }) {
  return (
    <div>
      <dt className="mb-3 text-lg font-semibold text-neutral-900 md:text-xl">
        Q. {q}
      </dt>
      <dd
        className="pl-0 text-lg leading-[2] text-neutral-700 md:text-xl"
        style={{ fontWeight: 300 }}
      >
        A. {a}
      </dd>
    </div>
  );
}

type InfoRowProps = {
  label: string;
  value: string;
};

function InfoRow({ label, value }: InfoRowProps) {
  return (
    <div className="grid grid-cols-1 gap-4 text-lg md:grid-cols-[240px_1fr] md:text-xl">
      <span className="text-neutral-500">{label}</span>
      <span className="text-neutral-800">{value}</span>
    </div>
  );
}

type NewsRowProps = {
  date: string;
  children: ReactNode;
  isLatest?: boolean;
};

function NewsRow({ date, children, isLatest = false }: NewsRowProps) {
  return (
    <div className="relative flex gap-5 pb-12 last:pb-0 [&:last-child_.tl-line]:hidden md:gap-8">
      {/* タイムラインの軸（縦ライン＋ドット） */}
      <div className="relative flex w-4 shrink-0 justify-center">
        <span
          className="tl-line absolute top-2 bottom-0 w-px bg-neutral-200"
          aria-hidden
        />
        <span
          className={
            "relative z-10 mt-1.5 block rounded-full ring-4 ring-white " +
            (isLatest ? "size-4 bg-neutral-900" : "size-2.5 bg-neutral-300")
          }
          aria-hidden
        />
      </div>

      {/* 本文 */}
      <div className="min-w-0 flex-1">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <span
            className={
              isLatest
                ? "text-xl font-medium text-neutral-900 md:text-2xl"
                : "text-lg text-neutral-400 md:text-xl"
            }
          >
            {date}
          </span>
          {isLatest && (
            <span className="inline-block rounded-full bg-neutral-900 px-3 py-1 text-xs font-medium tracking-[0.2em] text-white">
              最新
            </span>
          )}
        </div>
        <div
          className={
            "min-w-0 text-lg leading-relaxed md:text-xl " +
            (isLatest ? "text-neutral-800" : "text-neutral-500")
          }
        >
          {children}
        </div>
      </div>
    </div>
  );
}
