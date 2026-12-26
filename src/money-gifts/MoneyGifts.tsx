import type { PaymentMethod } from '../wishlist/model'
import { CopyButton } from './CopyButton'

const Row = ({ label, value, copyAs }: { label: string; value: string; copyAs?: string }) => (
  <div className="flex items-center gap-4 border-b border-[#45413a] py-4">
    <div className="min-w-0 flex-1"><dt className="text-sm text-[#cfc8b6]">{label}</dt><dd className="text-lg break-words">{value}</dd></div>
    {copyAs && <CopyButton value={value} what={copyAs} />}
  </div>
)

export const MoneyGifts = ({ methods }: { methods: PaymentMethod[] }) => (
  <section id="dinero" className="bg-ink text-ivory">
    <div className="mx-auto grid max-w-[1168px] gap-10 px-6 py-18 md:grid-cols-[2fr_3fr] md:gap-16">
      <div className="flex flex-col gap-4">
        <h2 className="text-4xl leading-tight">También puedes regalarme dinero</h2>
        <p className="max-w-[38ch] text-[#cfc8b6]">Si prefieres que yo elija, copia estos datos en la aplicación de tu banco.</p>
      </div>
      <div className="flex flex-col gap-12">
        {methods.map((method) => (
          <div key={method.id} className="flex flex-wrap gap-8">
            <dl className="min-w-0 flex-[999_1_280px] border-t border-gold">
              <Row label="Banco o plataforma" value={[method.provider, method.accountType].filter(Boolean).join(', ')} />
              <Row label="Número" value={method.accountNumber} copyAs="el número" />
              <Row label="Titular" value={method.holderName} copyAs="el titular" />
            </dl>
            {method.qrUrl && <img src={method.qrUrl} alt={`Código QR de ${method.provider}`} className="size-44 bg-white object-contain" />}
          </div>
        ))}
      </div>
    </div>
  </section>
)
