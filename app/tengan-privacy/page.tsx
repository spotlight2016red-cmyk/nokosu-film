import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "点眼見守り プライバシーポリシー",
  },
  description:
    "「点眼見守り」のプライバシーポリシーです。本サービスにおける情報の取り扱い方針を掲載しています。",
};

export default function TenganPrivacyPage() {
  return (
    <main className="min-h-screen bg-white px-5 py-12 text-neutral-800 sm:px-6 md:py-16">
      <article className="mx-auto w-full max-w-2xl">
        <h1 className="text-2xl font-semibold leading-snug text-neutral-900 md:text-3xl">
          点眼見守り プライバシーポリシー
        </h1>
        <p className="mt-4 text-sm text-neutral-600 md:text-base">
          制定日：2026年8月20日
        </p>
        <p className="mt-8 leading-relaxed md:text-lg">
          「点眼見守り」（以下「本サービス」といいます）は、利用者のプライバシーを尊重し、本サービスにおいて取り扱う情報を以下の方針に基づき適切に管理します。
        </p>

        <section className="mt-10">
          <h2 className="text-xl font-semibold text-neutral-900 md:text-2xl">
            1. 取得する情報
          </h2>
          <p className="mt-4 leading-relaxed md:text-lg">
            本サービスでは、サービス提供に必要な範囲で、以下の情報を取得または利用する場合があります。
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed md:text-lg">
            <li>Amazon AlexaおよびLogin with Amazonとの連携に必要なユーザー識別情報</li>
            <li>点眼予定時刻など、利用者が本サービスに設定した情報</li>
            <li>点眼の実施・未実施など、本サービスの機能提供に必要な利用記録</li>
            <li>アプリやシステムの動作確認、障害対応に必要な技術情報</li>
          </ul>
          <p className="mt-4 leading-relaxed md:text-lg">
            Amazonアカウントのパスワードを本サービスが取得・保存することはありません。
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-semibold text-neutral-900 md:text-2xl">
            2. 利用目的
          </h2>
          <p className="mt-4 leading-relaxed md:text-lg">
            取得した情報は、以下の目的で利用します。
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed md:text-lg">
            <li>点眼時間の通知</li>
            <li>点眼の実施状況の確認</li>
            <li>Alexaを利用した音声通知</li>
            <li>本サービスの提供、維持および改善</li>
            <li>不具合や障害への対応</li>
            <li>不正利用の防止およびセキュリティ確保</li>
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-semibold text-neutral-900 md:text-2xl">
            3. 第三者への提供
          </h2>
          <p className="mt-4 leading-relaxed md:text-lg">
            本サービスは、法令に基づく場合を除き、利用者の情報を本人の同意なく第三者へ販売または提供しません。
          </p>
          <p className="mt-4 leading-relaxed md:text-lg">
            ただし、本サービスの機能を提供するため、Amazon Alexa、Login with Amazon、Amazon Web Services（AWS）等の外部サービスを利用する場合があります。
          </p>
          <p className="mt-4 leading-relaxed md:text-lg">
            これらのサービスにおける情報の取り扱いについては、各サービス提供事業者のプライバシーポリシーが適用されます。
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-semibold text-neutral-900 md:text-2xl">
            4. 情報の管理
          </h2>
          <p className="mt-4 leading-relaxed md:text-lg">
            本サービスでは、取得した情報について、不正アクセス、紛失、漏えい、改ざん等を防止するため、合理的な安全管理措置を講じます。
          </p>
          <p className="mt-4 leading-relaxed md:text-lg">
            また、サービスの提供に必要な範囲を超えて情報を保持しないよう努めます。
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-semibold text-neutral-900 md:text-2xl">
            5. 利用者による情報の削除
          </h2>
          <p className="mt-4 leading-relaxed md:text-lg">
            利用者から、本サービスが保有する情報の確認、修正または削除の申し出があった場合は、本人確認のうえ合理的な範囲で対応します。
          </p>
          <p className="mt-4 leading-relaxed md:text-lg">
            Amazonとのアカウント連携については、Amazon AlexaアプリまたはAmazonアカウントの設定から解除できる場合があります。
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-semibold text-neutral-900 md:text-2xl">
            6. 外部サービスについて
          </h2>
          <p className="mt-4 leading-relaxed md:text-lg">
            本サービスでは、以下の外部サービスを利用する場合があります。
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed md:text-lg">
            <li>Amazon Alexa</li>
            <li>Login with Amazon</li>
            <li>Amazon Web Services（AWS）</li>
          </ul>
          <p className="mt-4 leading-relaxed md:text-lg">
            各サービスに送信される情報については、本サービスの機能提供に必要な範囲に限定します。
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-semibold text-neutral-900 md:text-2xl">
            7. 本ポリシーの変更
          </h2>
          <p className="mt-4 leading-relaxed md:text-lg">
            本サービスの機能変更、法令の変更その他必要に応じて、本プライバシーポリシーを変更する場合があります。
          </p>
          <p className="mt-4 leading-relaxed md:text-lg">
            変更後の内容は、本ページへの掲載その他適切な方法により公表します。
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-semibold text-neutral-900 md:text-2xl">
            8. お問い合わせ
          </h2>
          <p className="mt-4 leading-relaxed md:text-lg">
            本サービスおよび個人情報の取り扱いに関するお問い合わせは、以下までご連絡ください。
          </p>
          <p className="mt-4 leading-relaxed md:text-lg">
            運営者：SPOTLIGHT
          </p>
          <p className="mt-2 leading-relaxed md:text-lg">
            メールアドレス：
            <a
              href="mailto:info@spotlight-allone.com"
              className="text-neutral-900 underline underline-offset-2 hover:text-neutral-700"
            >
              info@spotlight-allone.com
            </a>
          </p>
        </section>
      </article>
    </main>
  );
}
