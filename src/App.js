import { useState, useEffect, useMemo } from "react";
import "./App.css";
import { supabase } from "./supabaseClient";

const getTimeAgoString = (timestamp) => {
  if (!timestamp) return "";

  const now = new Date();
  const then = new Date(timestamp);
  const diff = now - then;

  const minutes = Math.floor(diff / (1000 * 60)) % 60;
  const hours = Math.floor(diff / (1000 * 60 * 60));

  const parts = [];

  if (hours === 0 && minutes === 0) return "0 minuter";
  if (hours > 0) {
    parts.push(`${hours} ${hours === 1 ? "timme" : "timmar"}`);
  }

  if (minutes > 0) {
    parts.push(`${minutes} ${minutes === 1 ? "minut" : "minuter"}`);
  }

  return parts.join(" och ") + " sedan";
};

function App() {
  const [latestCheckin, setLatestCheckin] = useState(null);
  const [hasFetched, setHasFetched] = useState(false);

  const fetchCheckin = async () => {
    const { data, error } = await supabase
      .from("LatestCheckin")
      .select("latest_checkin")
      .limit(1)
      .single();

    if (error) {
      console.error("Kunde inte hämta checkin:", error);
    } else {
      setLatestCheckin(data.latest_checkin);
      setHasFetched(true);
    }
  };

  const checkin = async () => {
    const { error } = await supabase
      .from("LatestCheckin")
      .update({ latest_checkin: new Date().toISOString() })
      .eq("id", 1);

    if (error) {
      console.error("Fel vid uppdatering:", error);
    } else {
      console.log("Uppdatering lyckades!");
      fetchCheckin();
    }
  };
  const checkout = async () => {
    const { error } = await supabase
      .from("LatestCheckin")
      .update({ latest_checkin: null })
      .eq("id", 1);

    if (error) {
      console.error("Fel vid uppdatering:", error);
    } else {
      console.log("Uppdatering lyckades!");
      fetchCheckin();
    }
  };

  useEffect(() => {
    const { pathname } = window.location;
    if (pathname === "/checkin") {
      checkin();
    } else if (pathname === "/checkout") {
      checkout();
    } else {
      fetchCheckin();
    }
    window.history.replaceState(null, "", "/");
  }, []);

  const content = useMemo(() => {
    if (!hasFetched) return null;
    if (latestCheckin)
      return (
        <>
          <h1>
            {new Date(latestCheckin).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </h1>
          <p>
            Det är {getTimeAgoString(latestCheckin)} sedan någon checkade in på
            tennisbanan.
          </p>
          {/* <button onClick={checkin}>
            <p>Checka in</p>
          </button> */}
        </>
      );
    return <p>Tennisbanan är ledig!</p>;
  }, [hasFetched, latestCheckin]);

  return (
    <div className="App">
      <header className="App-header">{content}</header>
    </div>
  );
}

export default App;
