import { Building2, Mail, Phone, Globe } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 bg-white mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Building2 className="h-4 w-4" />
              <span className="text-sm font-normal">MBRL ECM</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              Enterprise Content Management System for Dubai Government entities,
              powered by Mohammed Bin Rashid Library.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-normal mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="#" className="hover:text-[#E85D31] transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-[#E85D31] transition-colors">API Reference</a></li>
              <li><a href="#" className="hover:text-[#E85D31] transition-colors">Support Portal</a></li>
              <li><a href="#" className="hover:text-[#E85D31] transition-colors">Training Materials</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-sm font-normal mb-4">Resources</h3>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="#" className="hover:text-[#E85D31] transition-colors">ISO Standards</a></li>
              <li><a href="#" className="hover:text-[#E85D31] transition-colors">Compliance Guide</a></li>
              <li><a href="#" className="hover:text-[#E85D31] transition-colors">Best Practices</a></li>
              <li><a href="#" className="hover:text-[#E85D31] transition-colors">Release Notes</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-normal mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-gray-500">
              <li className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5" />
                <span>support@mbrl.ae</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5" />
                <span>+971 4 515 5555</span>
              </li>
              <li className="flex items-center gap-2">
                <Globe className="h-3.5 w-3.5" />
                <span>www.mbrl.gov.ae</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
          <div>
            © {currentYear} Mohammed Bin Rashid Library. All rights reserved.
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#E85D31] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#E85D31] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[#E85D31] transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}