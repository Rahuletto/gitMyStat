import { Options } from "@/types/AnimateOptions";

export function animate(svgString: string, options?: Options): string {
  if (options?.error) return svgString;

  const pathRegex = /<path[^>]*\bd="([^"]*)"/gi;
  let match;
  let index = 0;
  while ((match = pathRegex.exec(svgString)) !== null) {
    if (match[1].length > 40) {
      svgString = svgString.replace(
        match[0],
        `${match[0]} class="long-path" style="animation: fadein 0.3s ${Math.min(index * (options?.delay || 0.1), 0.3) + 0.05}s cubic-bezier(0.68, -0.55, 0.27, 1.55) forwards; opacity: 0;"`
      );
      index++;
    }
  }

  if (options?.bar) {
    const clip = /<rect[^>]*\bclip-path="([^"]*)"/gi;
    match = "";
    index = 0;
    while ((match = clip.exec(svgString)) !== null) {
      if (match[1].includes("cp-id-1")) {
        svgString = svgString.replace(
          match[0],
          `${match[0]} class="barchart" style="animation: fadein 0.4s ${Math.min(index * (options?.delay || 0.4), 0.4) + 0.05}s cubic-bezier(0.68, -0.55, 0.27, 1.55) forwards; opacity: 0;"`
        );
        index++;
      }
    }
  }
  const style = `
  <script type="text/javascript">
        <![CDATA[
            // Intersection Observer setup
            const observer = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        startAnimations(); // Call a function to start animations
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });

            // Observe the SVG root element
            const svgRoot = document.documentElement;
            observer.observe(svgRoot);

            // Function to start animations
            function startAnimations() {
                // Your animation start logic here
                console.log('SVG is in view, start animations!');
            }
        ]]>
    </script>
    
      <style>
      @keyframes slide {
        from {
            transform: scaleX(0);
        } to {
         transform: scaleX(1);
         }
      }
        @keyframes fadein {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
          svg {
            animation: fadein 0.2s ease-out forwards;
          }
          image {
            opacity: 0;
            animation: fadein 0.3s 0.1s cubic-bezier(0.68, -0.55, 0.27, 1.55) forwards;
          }
            .barchart, .long-path, image {
            transition: 0.3s cubic-bezier(0.68, -0.55, 0.27, 1.55);
            }
      </style>
    `;
  const splitter = svgString.split('/svg">');
  return splitter[0] + '/svg">' + style + splitter[1];
}
