import { Package, RefreshCw, HelpCircle, Clock, Shield, Mail } from 'lucide-react';

export function ShippingFAQ() {
  return (
    <div className="min-h-screen py-20 bg-[#FAF8F5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl text-[#8B7355] mb-4">Shipping & Returns</h1>
          <p className="text-[#6B5D52]">Everything you need to know about delivery and our return policy</p>
        </div>

        {/* Quick Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-white p-6 text-center">
            <Package className="w-8 h-8 text-[#8B7355] mx-auto mb-3" />
            <h3 className="text-[#8B7355] mb-2">Free Shipping</h3>
            <p className="text-sm text-[#6B5D52]">On orders over $100</p>
          </div>
          <div className="bg-white p-6 text-center">
            <Clock className="w-8 h-8 text-[#8B7355] mx-auto mb-3" />
            <h3 className="text-[#8B7355] mb-2">Fast Delivery</h3>
            <p className="text-sm text-[#6B5D52]">3-5 business days</p>
          </div>
          <div className="bg-white p-6 text-center">
            <RefreshCw className="w-8 h-8 text-[#8B7355] mx-auto mb-3" />
            <h3 className="text-[#8B7355] mb-2">30-Day Returns</h3>
            <p className="text-sm text-[#6B5D52]">No questions asked</p>
          </div>
        </div>

        {/* Shipping Information */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Package className="w-6 h-6 text-[#8B7355]" />
            <h2 className="text-2xl text-[#8B7355]">Shipping Information</h2>
          </div>
          
          <div className="bg-white p-8 space-y-6">
            <div>
              <h3 className="text-lg text-[#8B7355] mb-2">Delivery Times</h3>
              <ul className="space-y-2 text-[#6B5D52]">
                <li className="flex items-start gap-2">
                  <span className="text-[#D4A59A]">•</span>
                  <span><strong>Standard Shipping:</strong> 3-5 business days</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#D4A59A]">•</span>
                  <span><strong>Express Shipping:</strong> 1-2 business days ($15)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#D4A59A]">•</span>
                  <span><strong>International:</strong> 7-14 business days</span>
                </li>
              </ul>
            </div>

            <div className="pt-6 border-t border-[#E8DFD8]">
              <h3 className="text-lg text-[#8B7355] mb-2">Shipping Costs</h3>
              <ul className="space-y-2 text-[#6B5D52]">
                <li className="flex items-start gap-2">
                  <span className="text-[#D4A59A]">•</span>
                  <span>Orders over $100: <strong>FREE</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#D4A59A]">•</span>
                  <span>Orders under $100: $10</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#D4A59A]">•</span>
                  <span>Sample kits: Always FREE</span>
                </li>
              </ul>
            </div>

            <div className="pt-6 border-t border-[#E8DFD8]">
              <h3 className="text-lg text-[#8B7355] mb-2">Order Processing</h3>
              <p className="text-[#6B5D52]">
                Orders are processed within 1-2 business days. You'll receive a tracking number 
                via email once your order ships. All orders are shipped from our facility in a 
                protective box with elegant ÉLYSÉE packaging.
              </p>
            </div>
          </div>
        </div>

        {/* Returns & Refunds */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <RefreshCw className="w-6 h-6 text-[#8B7355]" />
            <h2 className="text-2xl text-[#8B7355]">Returns & Refunds</h2>
          </div>
          
          <div className="bg-white p-8 space-y-6">
            <div>
              <h3 className="text-lg text-[#8B7355] mb-2">30-Day Return Policy</h3>
              <p className="text-[#6B5D52] mb-4">
                We want you to love your fragrance. If you're not completely satisfied, you can 
                return your purchase within 30 days for a full refund—no questions asked.
              </p>
              <ul className="space-y-2 text-[#6B5D52]">
                <li className="flex items-start gap-2">
                  <span className="text-[#D4A59A]">•</span>
                  <span>Items must be in original packaging</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#D4A59A]">•</span>
                  <span>We accept gently used bottles (up to 50% used)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#D4A59A]">•</span>
                  <span>Refunds processed within 5-7 business days</span>
                </li>
              </ul>
            </div>

            <div className="pt-6 border-t border-[#E8DFD8]">
              <h3 className="text-lg text-[#8B7355] mb-2">How to Return</h3>
              <ol className="space-y-2 text-[#6B5D52]">
                <li className="flex items-start gap-2">
                  <span className="text-[#8B7355]">1.</span>
                  <span>Contact us at returns@elysee.com to initiate a return</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8B7355]">2.</span>
                  <span>We'll send you a prepaid return label</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8B7355]">3.</span>
                  <span>Pack the item securely and ship it back</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8B7355]">4.</span>
                  <span>Receive your refund once we process the return</span>
                </li>
              </ol>
            </div>

            <div className="pt-6 border-t border-[#E8DFD8]">
              <h3 className="text-lg text-[#8B7355] mb-2">Exchanges</h3>
              <p className="text-[#6B5D52]">
                Want to try a different fragrance? We're happy to exchange your purchase. Simply 
                follow the return process and place a new order for your desired scent. We'll 
                refund the difference if applicable.
              </p>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <HelpCircle className="w-6 h-6 text-[#8B7355]" />
            <h2 className="text-2xl text-[#8B7355]">Frequently Asked Questions</h2>
          </div>
          
          <div className="bg-white divide-y divide-[#E8DFD8]">
            <div className="p-6">
              <h3 className="text-lg text-[#8B7355] mb-2">How should I store my perfume?</h3>
              <p className="text-[#6B5D52]">
                Keep your fragrances in a cool, dark place away from direct sunlight and heat. 
                A dresser drawer or closet shelf is ideal. Avoid storing in the bathroom where 
                humidity and temperature fluctuate.
              </p>
            </div>

            <div className="p-6">
              <h3 className="text-lg text-[#8B7355] mb-2">How long do perfumes last?</h3>
              <p className="text-[#6B5D52]">
                With proper storage, our perfumes maintain their quality for 3-5 years. The 
                concentration of oils in Eau de Parfum and Extrait de Parfum formulations helps 
                them last longer than lighter concentrations.
              </p>
            </div>

            <div className="p-6">
              <h3 className="text-lg text-[#8B7355] mb-2">Do you ship internationally?</h3>
              <p className="text-[#6B5D52]">
                Yes! We ship to over 50 countries worldwide. International shipping typically 
                takes 7-14 business days. Please note that customs fees may apply depending on 
                your country's regulations.
              </p>
            </div>

            <div className="p-6">
              <h3 className="text-lg text-[#8B7355] mb-2">Can I cancel or change my order?</h3>
              <p className="text-[#6B5D52]">
                If your order hasn't shipped yet, we can accommodate changes or cancellations. 
                Please contact us at support@elysee.com as soon as possible. Once an order ships, 
                you'll need to use our return process.
              </p>
            </div>

            <div className="p-6">
              <h3 className="text-lg text-[#8B7355] mb-2">Are your fragrances cruelty-free?</h3>
              <p className="text-[#6B5D52]">
                Absolutely. All ÉLYSÉE fragrances are 100% cruelty-free and IFRA compliant. 
                We never test on animals and work only with suppliers who share our values.
              </p>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="bg-[#F5F0EB] p-8 text-center">
          <Mail className="w-8 h-8 text-[#8B7355] mx-auto mb-4" />
          <h3 className="text-xl text-[#8B7355] mb-3">Still Have Questions?</h3>
          <p className="text-[#6B5D52] mb-6">
            Our customer service team is here to help
          </p>
          <a
            href="mailto:support@elysee.com"
            className="inline-block bg-[#8B7355] text-white px-8 py-3 hover:bg-[#6B5D52] transition-colors"
          >
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
}
