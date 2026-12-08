import { useDevice } from "@/providers/DeviceProvider";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Card = dynamic(() => import("./Card"), {
  ssr: false,
});

export default function Config() {
  const device = useDevice()
  const [origin, setOrigin] = useState("");

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);
  return (
    <>
      <section
        data-theme="default"
        id="config"
        className="dark:bg-dark-background dark:border-dark-border bg-light-background border-light-border flex min-h-screen w-full flex-col items-start justify-start gap-12 border-t-2 border-solid px-12 py-16 lg:px-48"
      >
        <h2 className="text-center text-5xl font-bold">Config</h2>
        <div className="flex flex-col justify-start">
          <p className="text-lg">
            Base URL:{" "}
            <code className="bg-background dark:text-color border-tip flex select-all rounded-xl border-2 px-4 py-2">
              {origin ? `${origin}/` : "/"}
            </code>
          </p>
        </div>
        <div className="flex flex-col justify-start">
          <h3 className="text-left text-3xl font-bold">Cards</h3>
          <p className="max-w-[800px] text-lg">
            These are the list of card component to display your GitHub profile,
            repository, and more. The card component is a dynamic component that
            can be configured.
          </p>
        </div>

        <div className="flex flex-col gap-4 w-full">
          <h4 className="text-left text-3xl font-bold">User</h4>
          <div className="grid w-full gap-12 rounded-xl"
            style={{
              gridTemplateColumns: "repeat(auto-fill, minmax(24rem, 1fr))",
              gridTemplateRows: "min-content",
            }}>
            <Card
              url="/user?username=rahuletto"
              text="/user?username=rahuletto"
              width={285}
            />
          </div>
        </div>

        <div className="flex flex-col gap-4 w-full">
          <h4 className="text-left text-3xl font-bold">Recent</h4>
          <div className="grid w-full gap-12 rounded-xl"
            style={{
              gridTemplateColumns: "repeat(auto-fill, minmax(24rem, 1fr))",
              gridTemplateRows: "min-content",
            }}>
            <Card
              url="/recent?username=rahuletto"
              text="/recent?username=rahuletto"
              width={300}
            />
          </div>
        </div>

        <div className="flex flex-col gap-4 w-full">
          <h4 className="text-left text-3xl font-bold">Repo</h4>
          <div className="grid w-full gap-12 rounded-xl"
            style={{
              gridTemplateColumns: "repeat(auto-fill, minmax(24rem, 1fr))",
              gridTemplateRows: "min-content",
            }}>
            <Card
              url="/repo?username=rahuletto&repo=gitmystat"
              text="/repo?username=rahuletto&repo=gitmystat"
              width={300}
            />
          </div>
        </div>

        <div className="flex flex-col gap-4 w-full">
          <h4 className="text-left text-3xl font-bold">Top Languages</h4>
          <div
            className="grid w-full gap-12 rounded-xl"
            style={{
              gridTemplateColumns: "repeat(auto-fill, minmax(24rem, 1fr))",
              gridTemplateRows: "min-content",
            }}
          >
            <Card
              url="/top?username=rahuletto"
              text="/top?username=rahuletto"
              width={300}
            />
            <Card
              url="/top?username=rahuletto&layout=bar"
              text="/top?username=rahuletto&layout=bar"
              width={300}
            />
            <Card
              url="/top?username=rahuletto&layout=compact"
              text="/top?username=rahuletto&layout=compact"
              width={(device == 'mobile' ? 300 : 500)}
            />
          </div>
        </div>

        <div className="flex flex-col gap-4 w-full">
          <h4 className="text-left text-3xl font-bold">Wakatime</h4>
          <div
            className="grid w-full gap-12 rounded-xl"
            style={{
              gridTemplateColumns: "repeat(auto-fill, minmax(24rem, 1fr))",
              gridTemplateRows: "min-content",
            }}
          >
            <Card
              url="/wakatime?username=rahuletto"
              text="/wakatime?username=rahuletto"
              width={300}
            />
            <Card
              url="/wakatime?username=rahuletto&layout=bar"
              text="/wakatime?username=rahuletto&layout=bar"
              width={300}
            />
            <Card
              url="/wakatime?username=rahuletto&layout=compact"
              text="/wakatime?username=rahuletto&layout=compact"
              width={(device == 'mobile' ? 300 : 500)}
            />
          </div>
        </div>

        <div className="flex flex-col gap-4 w-full">
          <h4 className="text-left text-3xl font-bold">Views</h4>
          <div
            className="grid w-full gap-12 rounded-xl"
            style={{
              gridTemplateColumns: "repeat(auto-fill, minmax(24rem, 1fr))",
              gridTemplateRows: "min-content",
            }}
          >
            <Card
              url="/views?username=rahuletto"
              text="/views?username=rahuletto"
              width={200}
            />
            <Card
              url="/views?username=rahuletto&nobg=true"
              text="/views?username=rahuletto&nobg=true"
              width={200}
            />
            <Card
              url="/views?username=rahuletto&nobg=true&samp=true"
              text="/views?username=rahuletto&nobg=true&samp=true"
              width={200}
            />
            <Card
              url="/views?username=rahuletto&size=large"
              text="/views?username=rahuletto&size=large"
              width={240}
            />
            <Card
              url="/user?username=rahuletto&showViews=true"
              text="/user?username=rahuletto&showViews=true"
              width={285}
            />
          </div>
        </div>

        <div className="flex flex-col gap-4 w-full">
          <h4 className="text-left text-3xl font-bold">Streak</h4>
          <div className="grid w-full gap-12 rounded-xl"
            style={{
              gridTemplateColumns: "repeat(auto-fill, minmax(24rem, 1fr))",
              gridTemplateRows: "min-content",
            }}>
            <Card
              url="/streak?username=rahuletto"
              text="/streak?username=rahuletto"
              width={285}
            />
            <Card
              url="/streak?username=rahuletto&layout=compact"
              text="/streak?username=rahuletto&layout=compact"
              width={285}
            />
          </div>
        </div>

        <div className="flex flex-col gap-4 w-full">
          <h4 className="text-left text-3xl font-bold">Tenure</h4>
          <div className="grid w-full gap-12 rounded-xl"
            style={{
              gridTemplateColumns: "repeat(auto-fill, minmax(24rem, 1fr))",
              gridTemplateRows: "min-content",
            }}>
            <Card
              url="/tenure?username=rahuletto"
              text="/tenure?username=rahuletto"
              width={340}
            />
            <Card
              url="/tenure?username=rahuletto&layout=compact"
              text="/tenure?username=rahuletto&layout=compact"
              width={340}
            />
          </div>
        </div>

        <div className="flex flex-col gap-4 w-full">
          <h4 className="text-left text-3xl font-bold">Top Repos</h4>
          <div className="grid w-full gap-12 rounded-xl"
            style={{
              gridTemplateColumns: "repeat(auto-fill, minmax(24rem, 1fr))",
              gridTemplateRows: "min-content",
            }}>
            <Card
              url="/top-repos?username=rahuletto"
              text="/top-repos?username=rahuletto"
              width={400}
            />
            <Card
              url="/top-repos?username=rahuletto&layout=compact"
              text="/top-repos?username=rahuletto&layout=compact"
              width={400}
            />
            <Card
              url="/top-repos?username=rahuletto&layout=bar"
              text="/top-repos?username=rahuletto&layout=bar"
              width={400}
            />
          </div>
        </div>

        <div className="flex flex-col gap-4 w-full">
          <h4 className="text-left text-3xl font-bold">Reviews</h4>
          <div className="grid w-full gap-12 rounded-xl"
            style={{
              gridTemplateColumns: "repeat(auto-fill, minmax(24rem, 1fr))",
              gridTemplateRows: "min-content",
            }}>
            <Card
              url="/reviews?username=rahuletto"
              text="/reviews?username=rahuletto"
              width={300}
            />
            <Card
              url="/reviews?username=rahuletto&layout=compact"
              text="/reviews?username=rahuletto&layout=compact"
              width={300}
            />
          </div>
        </div>

        <div className="flex flex-col gap-4 w-full">
          <h4 className="text-left text-3xl font-bold">Heatmap</h4>
          <div className="grid w-full gap-12 rounded-xl"
            style={{
              gridTemplateColumns: "repeat(auto-fill, minmax(24rem, 1fr))",
              gridTemplateRows: "min-content",
            }}>
            <Card
              url="/heatmap?username=rahuletto"
              text="/heatmap?username=rahuletto"
              width={(device == 'mobile' ? 320 : 480)}
            />
            <Card
              url="/heatmap?username=rahuletto&layout=compact"
              text="/heatmap?username=rahuletto&layout=compact"
              width={(device == 'mobile' ? 320 : 480)}
            />
          </div>
        </div>
      </section>
    </>
  );
}
