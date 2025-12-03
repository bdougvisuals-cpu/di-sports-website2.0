import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2, Calendar, Clock } from "lucide-react";
import { format } from "date-fns";

export default function LiveScoresIntegration() {
  const [activeTab, setActiveTab] = useState("soccer");
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);

  const sportMapping = {
    soccer: "Soccer",
    football: "American Football",
    basketball: "Basketball"
  };

  useEffect(() => {
    fetchScores(activeTab);
  }, [activeTab]);

  const fetchScores = async (sport) => {
    setLoading(true);
    try {
      // Fetch next 15 events for the sport
      const response = await fetch(
        `https://www.thesportsdb.com/api/v1/json/3/eventsnextleague.php?id=4328`
      );
      
      // Try getting live and recent events
      const today = format(new Date(), "yyyy-MM-dd");
      const liveResponse = await fetch(
        `https://www.thesportsdb.com/api/v2/json/40130162/eventsday.php?d=${today}&s=${sportMapping[sport]}`
      );
      
      const liveData = await liveResponse.json();
      
      if (liveData.events && liveData.events.length > 0) {
        // Sort by status - live first, then by time
        const sortedEvents = liveData.events.sort((a, b) => {
          if (a.strStatus === "In Progress" && b.strStatus !== "In Progress") return -1;
          if (a.strStatus !== "In Progress" && b.strStatus === "In Progress") return 1;
          return 0;
        });
        setEvents(sortedEvents.slice(0, 15));
      } else {
        // If no events today, try to get recent or upcoming events for that sport
        const allEventsResponse = await fetch(
          `https://www.thesportsdb.com/api/v1/json/3/searchevents.php?e=&s=${sportMapping[sport]}`
        );
        const allEventsData = await allEventsResponse.json();
        
        if (allEventsData.event) {
          // Get the most recent events
          const recentEvents = allEventsData.event
            .filter(e => e.strSport === sportMapping[sport])
            .slice(0, 15);
          setEvents(recentEvents);
        } else {
          setEvents([]);
        }
      }
    } catch (error) {
      console.error("Error fetching scores:", error);
      setEvents([]);
    }
    setLoading(false);
  };

  const getEventStatus = (event) => {
    if (event.strStatus === "Match Finished" || event.strStatus === "FT") {
      return { label: "Final", color: "bg-gray-500" };
    } else if (event.strStatus === "In Progress" || event.strStatus?.includes("'")) {
      return { label: "Live", color: "bg-red-500 animate-pulse" };
    } else if (event.strStatus === "Not Started" || event.strStatus === "NS") {
      return { label: event.strTime || "Scheduled", color: "bg-blue-500" };
    }
    return { label: event.strStatus || "Scheduled", color: "bg-gray-500" };
  };

  const formatEventDate = (dateStr, timeStr) => {
    if (!dateStr) return null;
    try {
      const date = new Date(dateStr);
      return format(date, "MMM d, yyyy");
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="w-full">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-6" style={{backgroundColor: '#2a2a2a'}}>
          <TabsTrigger 
            value="soccer"
            style={activeTab === "soccer" ? {backgroundColor: '#b4d6e0', color: '#0f1f40'} : {color: '#b4d6e0'}}
          >
            Soccer
          </TabsTrigger>
          <TabsTrigger 
            value="football"
            style={activeTab === "football" ? {backgroundColor: '#b4d6e0', color: '#0f1f40'} : {color: '#b4d6e0'}}
          >
            Football
          </TabsTrigger>
          <TabsTrigger 
            value="basketball"
            style={activeTab === "basketball" ? {backgroundColor: '#b4d6e0', color: '#0f1f40'} : {color: '#b4d6e0'}}
          >
            Basketball
          </TabsTrigger>
        </TabsList>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin" style={{color: '#b4d6e0'}} />
          </div>
        ) : events.length === 0 ? (
          <div className="text-center py-12">
            <p style={{color: '#808185'}}>No games available at the moment. Check back later!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {events.map((event) => {
              const status = getEventStatus(event);
              return (
                <Card key={event.idEvent} className="border-none overflow-hidden" style={{backgroundColor: '#2a2a2a'}}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between mb-2">
                      <Badge className={`${status.color} text-white border-none text-xs`}>
                        {status.label}
                      </Badge>
                      <div className="flex items-center gap-1 text-xs" style={{color: '#808185'}}>
                        <Clock className="w-3 h-3" />
                        <span>{event.strTime || event.strTimeLocal || "TBD"}</span>
                      </div>
                    </div>
                    <CardTitle className="text-sm font-semibold" style={{color: '#b4d6e0'}}>
                      {event.strLeague}
                    </CardTitle>
                    {event.dateEvent && (
                      <p className="text-xs" style={{color: '#808185'}}>
                        {formatEventDate(event.dateEvent)}
                      </p>
                    )}
                  </CardHeader>
                  <CardContent>
                    {/* Home Team */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3 flex-1">
                        {event.strHomeTeamBadge && (
                          <img 
                            src={event.strHomeTeamBadge} 
                            alt={event.strHomeTeam}
                            className="w-8 h-8 object-contain"
                          />
                        )}
                        <span className="text-white font-medium text-sm">{event.strHomeTeam}</span>
                      </div>
                      <span className="text-2xl font-bold text-white ml-2">
                        {event.intHomeScore ?? '-'}
                      </span>
                    </div>

                    {/* Away Team */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 flex-1">
                        {event.strAwayTeamBadge && (
                          <img 
                            src={event.strAwayTeamBadge} 
                            alt={event.strAwayTeam}
                            className="w-8 h-8 object-contain"
                          />
                        )}
                        <span className="text-white font-medium text-sm">{event.strAwayTeam}</span>
                      </div>
                      <span className="text-2xl font-bold text-white ml-2">
                        {event.intAwayScore ?? '-'}
                      </span>
                    </div>

                    {/* Venue */}
                    {event.strVenue && (
                      <div className="mt-3 pt-3 border-t flex items-center gap-1 text-xs" style={{borderColor: '#3a3a3a', color: '#808185'}}>
                        <Calendar className="w-3 h-3" />
                        <span>{event.strVenue}</span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </Tabs>
    </div>
  );
}