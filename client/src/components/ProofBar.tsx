import { motion } from "framer-motion";

export default function ProofBar() {
  // todo: remove mock functionality - replace with real client logos
  const clientLogos = [
    "Broadcom", "Island", "Seagate", "HID Global", "Hexagon ETQ", 
    "Threat Modeler", "LRN", "AuthID", "Carasoft", "TD Synnex",
    "Westcon", "Invictus Capital", "Taleo Capital", "Falfurrias Capital Partners"
  ];

  // Create enough logos to ensure complete rows for all responsive breakpoints
  // LCM of 2,3,4,5,6 = 60, so we need 60 logos total for perfect rows
  const extendedLogos = [];
  while (extendedLogos.length < 60) {
    extendedLogos.push(...clientLogos);
  }
  const completeLogos = extendedLogos.slice(0, 60); // Exactly 60 logos


  return (
    <section className="py-16 px-8 border-b">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-12">
          <div className="space-y-8">
            <p className="text-sm text-muted-foreground font-medium" data-testid="text-trusted-by">
              Trusted by over 125 companies
            </p>
            <div className="relative h-40 overflow-hidden">
              <motion.div
                className="space-y-4"
                animate={{ y: [0, -1200] }}
                transition={{
                  duration: 25,
                  ease: "linear",
                  repeat: Infinity
                }}
              >
                {/* Create multiple complete sets to ensure seamless looping */}
                {Array.from({ length: 3 }, (_, setIndex) => (
                  <div 
                    key={`set-${setIndex}`}
                    className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3"
                  >
                    {completeLogos.map((logo, logoIndex) => (
                      <div 
                        key={`set-${setIndex}-logo-${logoIndex}`}
                        className="bg-muted/30 border border-border rounded-lg p-3 flex items-center justify-center min-h-[60px] hover-elevate transition-all duration-300 opacity-60 hover:opacity-100"
                        data-testid={`text-client-logo-${setIndex}-${logoIndex}`}
                      >
                        <span className="text-xs text-muted-foreground font-medium text-center leading-tight">
                          {logo}
                        </span>
                      </div>
                    ))}
                  </div>
                ))}
              </motion.div>
              
              {/* Gradient fade effects */}
              <div className="absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-background to-transparent pointer-events-none" />
              <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-background to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}