import type { Metadata } from 'next'
import { Button, Callout, Card, PageHero, Section, TextLink } from '@/components/ui'
import { contactPhone, contactTextHref } from '@/components/siteConfig'
import { LegalBlock, LegalList, LegalP, LegalSubheading, LegalToc, type TocItem } from '@/components/pages/legal/LegalProse'

export const metadata: Metadata = {
  title: {
    absolute: 'Terms and Conditions | Bag Supply Co',
  },
  description:
    "Read BagSupplyCo's Terms and Conditions, including our return policy, shipping terms, payment policies, and custom order rules.",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://bagsupplyco.com/terms',
  },
}

const CONTENTS: TocItem[] = [
  { id: 'acceptance', label: '1. Acceptance of Terms' },
  { id: 'products-and-orders', label: '2. Products and Orders' },
  { id: 'pricing-and-payment', label: '3. Pricing and Payment' },
  { id: 'shipping-and-delivery', label: '4. Shipping and Delivery' },
  { id: 'custom-orders', label: '5. Custom Orders and Artwork' },
  { id: 'returns-and-refunds', label: '6. Returns and Refunds' },
  { id: 'intellectual-property', label: '7. Intellectual Property' },
  { id: 'limitation-of-liability', label: '8. Limitation of Liability' },
  { id: 'governing-law', label: '9. Governing Law' },
  { id: 'changes', label: '10. Changes to These Terms' },
  { id: 'contact', label: '11. Contact Information' },
]

const label = (id: string) => CONTENTS.find((item) => item.id === id)?.label ?? ''

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms and Conditions"
        lede="Please read these terms carefully before placing an order or using our website."
        note={<span className="font-semibold">Effective Date: March 2026</span>}
      />

      <Section containerClassName="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] lg:gap-16">
        <aside className="min-w-0">
          <LegalToc items={CONTENTS} />
        </aside>

        <div className="min-w-0 divide-y divide-line">
          <LegalBlock id="acceptance" title={label('acceptance')} className="pb-12">
            <LegalP>
              By placing an order with BagSupplyCo, accessing our website, or otherwise engaging with our services,
              you agree to be bound by these Terms and Conditions. If you do not agree to these terms, please refrain
              from using our services.
            </LegalP>
            <LegalP>
              These Terms and Conditions apply to all customers, including retail buyers, wholesale accounts, and
              resellers.
            </LegalP>
          </LegalBlock>

          <LegalBlock id="products-and-orders" title={label('products-and-orders')} className="py-12">
            <LegalSubheading>2.1 Product Availability</LegalSubheading>
            <LegalP className="mt-3">
              All orders are subject to product availability. BagSupplyCo reserves the right to limit order quantities
              and to discontinue products at any time without prior notice.
            </LegalP>

            <LegalSubheading>2.2 Order Confirmation</LegalSubheading>
            <LegalP className="mt-3">
              An order is not confirmed until you receive written confirmation from BagSupplyCo. We reserve the right
              to refuse or cancel any order for any reason, including but not limited to errors in pricing or product
              descriptions.
            </LegalP>

            <LegalSubheading>2.3 Minimum Orders</LegalSubheading>
            <LegalP className="mt-3">
              Minimum order quantities may apply to certain products. Please refer to the product listing or contact
              us for details.
            </LegalP>
          </LegalBlock>

          <LegalBlock id="pricing-and-payment" title={label('pricing-and-payment')} className="py-12">
            <LegalP>
              All prices are listed in U.S. dollars and are subject to change without notice. The following payment
              terms apply:
            </LegalP>
            <LegalList>
              <li>A 3% credit card processing surcharge applies to all credit card transactions.</li>
              <li>Net 30 payment terms are available to qualified wholesale accounts upon approval.</li>
              <li>Late payments are subject to a 2% monthly finance charge on the outstanding balance.</li>
              <li>BagSupplyCo reserves the right to suspend or terminate account access for delinquent accounts.</li>
            </LegalList>
          </LegalBlock>

          <LegalBlock id="shipping-and-delivery" title={label('shipping-and-delivery')} className="py-12">
            <LegalSubheading>4.1 Processing Times</LegalSubheading>
            <LegalP className="mt-3">
              In-stock items ship the same business day when orders are placed before our daily cutoff time.
              Custom-printed orders ship within 2&ndash;3 weeks after proof approval (the holiday season can run longer).
            </LegalP>

            <LegalSubheading>4.2 Freight Charges</LegalSubheading>
            {/* Hard-rule note: "at checkout" is existing legal copy; the site is quote-only. Logged, not rewritten. */}
            <LegalP className="mt-3">
              Orders of 8 or more cases have no freight charge, fuel surcharge only. Orders under 8 cases ship UPS
              Ground at cost, which will be displayed at checkout or included in your quote.
            </LegalP>

            <LegalSubheading>4.3 Risk of Loss</LegalSubheading>
            <LegalP className="mt-3">
              Title and risk of loss for all products pass to the buyer upon delivery to the carrier. BagSupplyCo is
              not responsible for delays, damages, or losses that occur during transit.
            </LegalP>

            <LegalSubheading>4.4 Shipping Address</LegalSubheading>
            <LegalP className="mt-3">
              Customers are responsible for providing accurate shipping information. BagSupplyCo is not liable for
              shipments delivered to incorrect addresses provided by the customer.
            </LegalP>
          </LegalBlock>

          <LegalBlock id="custom-orders" title={label('custom-orders')} className="py-12">
            <LegalList>
              <li>A one-time custom artwork and plate fee of $75 per bag size applies to new custom print orders, plus $35 for each additional printed side (gussets or back). Reorders of the same design carry no new fee unless the artwork changes.</li>
              <li>
                Customers are responsible for ensuring all submitted artwork is accurate, complete, and does not
                infringe on any third-party intellectual property rights.
              </li>
              <li>
                BagSupplyCo will provide a digital proof for approval before production. Orders will not proceed
                without written customer approval of the proof.
              </li>
              <li>
                Once production has begun on a custom order, cancellations are not accepted and refunds will not be
                issued.
              </li>
              <li>
                Minor color variations between proofs and finished products may occur due to printing processes and are
                not grounds for return or refund.
              </li>
            </LegalList>
          </LegalBlock>

          <div className="py-12">
            <Card className="sm:p-8">
              <LegalBlock id="returns-and-refunds" title={label('returns-and-refunds')}>
                <p className="mt-4 max-w-2xl border-l-2 border-brand pl-4 font-semibold leading-relaxed text-ink md:text-lg">
                  BagSupplyCo does not accept returns or exchanges under standard circumstances. All sales are
                  considered final upon shipment.
                </p>

                <LegalSubheading>6.1 Damaged Items</LegalSubheading>
                <LegalP className="mt-3">
                  The only exception to our no-return policy is for items that arrive damaged or defective. If you
                  receive a damaged shipment, you must:
                </LegalP>
                <LegalList className="mt-3">
                  <li className="break-words">
                    Notify BagSupplyCo within 5 business days of delivery by contacting us at{' '}
                    <TextLink href="mailto:Marc.Castella@bagsupplyco.com" className="break-all">
                      Marc.Castella@bagsupplyco.com
                    </TextLink>{' '}
                    or <TextLink href="tel:+17048629256">(704) 862-9256</TextLink>.
                  </li>
                  <li>Provide photographic evidence of the damaged items and original packaging.</li>
                  <li>Retain all original packaging materials until the claim is resolved.</li>
                </LegalList>
                <LegalP>
                  Upon verification of the damage, BagSupplyCo will, at its sole discretion, issue a replacement
                  shipment or a credit toward a future order. Refunds to the original payment method may be issued in
                  cases where a replacement is not possible.
                </LegalP>

                <LegalSubheading>6.2 Exclusions &mdash; the following are never eligible for return or refund:</LegalSubheading>
                <LegalList className="mt-3">
                  <li>Custom-printed or personalized orders, once production has commenced.</li>
                  <li>Items that have been used, altered, or stored improperly.</li>
                  <li>Discrepancies in quantity not reported within 5 business days of delivery.</li>
                  <li>Orders where the customer provided incorrect specifications or artwork.</li>
                </LegalList>
              </LegalBlock>
            </Card>
          </div>

          <LegalBlock id="intellectual-property" title={label('intellectual-property')} className="py-12">
            <LegalP>
              All content on the BagSupplyCo website, including text, graphics, logos, and product images, is the
              property of BagSupplyCo and is protected by applicable intellectual property laws. Unauthorized use,
              reproduction, or distribution of any content is strictly prohibited.
            </LegalP>
          </LegalBlock>

          <LegalBlock id="limitation-of-liability" title={label('limitation-of-liability')} className="py-12">
            <LegalP>
              To the fullest extent permitted by law, BagSupplyCo shall not be liable for any indirect, incidental,
              special, or consequential damages arising from the use of our products or services, including but not
              limited to loss of revenue, loss of profits, or business interruption.
            </LegalP>
            <LegalP>
              In all cases, BagSupplyCo&apos;s total liability to any customer shall not exceed the amount paid for the
              specific order giving rise to the claim.
            </LegalP>
          </LegalBlock>

          <LegalBlock id="governing-law" title={label('governing-law')} className="py-12">
            <LegalP>
              These Terms and Conditions shall be governed by and construed in accordance with the laws of the State
              of North Carolina, without regard to its conflict of law provisions. Any disputes arising under these
              terms shall be resolved in the courts of Union County, North Carolina.
            </LegalP>
          </LegalBlock>

          <LegalBlock id="changes" title={label('changes')} className="py-12">
            <LegalP>
              BagSupplyCo reserves the right to update or modify these Terms and Conditions at any time. Changes will
              be posted on our website with an updated effective date. Continued use of our services following any
              changes constitutes acceptance of the revised terms.
            </LegalP>
          </LegalBlock>

          <LegalBlock id="contact" title={label('contact')} className="pt-12">
            <LegalP>If you have any questions about these Terms and Conditions, please contact us:</LegalP>
            <LegalList plain>
              <li className="break-words">
                <span className="font-semibold text-ink">Email:</span>{' '}
                <TextLink href="mailto:Marc.Castella@bagsupplyco.com" className="break-all">
                  Marc.Castella@bagsupplyco.com
                </TextLink>
              </li>
              <li>
                <span className="font-semibold text-ink">Phone:</span>{' '}
                <TextLink href="tel:+17048629256">(704) 862-9256</TextLink>
              </li>
              <li>
                <span className="font-semibold text-ink">Website:</span>{' '}
                <TextLink href="https://www.bagsupplyco.com">www.bagsupplyco.com</TextLink>
              </li>
            </LegalList>

            <Callout
              className="mt-12"
              action={
                <Button variant="secondary" href={contactTextHref}>
                  Text {contactPhone}
                </Button>
              }
            >
              Something else on your mind? Text us and a person on our team will answer.
            </Callout>
          </LegalBlock>
        </div>
      </Section>
    </>
  )
}
