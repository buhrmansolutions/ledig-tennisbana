import { useState, useEffect } from "react";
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
    }
  };

  useEffect(() => {
    fetchCheckin();
  }, []);

  const handleClick = async () => {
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
  return (
    <div className="App">
      <header className="App-header">
        {latestCheckin && (
          <>
            <h1>
              {new Date(latestCheckin).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </h1>
            <p>
              Det är {getTimeAgoString(latestCheckin)} sedan någon checkade in
              på tennisbanan.
            </p>
            <button onClick={handleClick}>
              <p>Checka in</p>
            </button>
          </>
        )}
      </header>
    </div>
  );
}

export default App;
