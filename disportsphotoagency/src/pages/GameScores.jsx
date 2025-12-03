import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Trophy, Trash2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const conferenceTeams = {
  "Big Ten": [
    "Illinois Fighting Illini",
    "Indiana Hoosiers",
    "Iowa Hawkeyes",
    "Maryland Terrapins",
    "Michigan State Spartans",
    "Michigan Wolverines",
    "Minnesota Golden Gophers",
    "Nebraska Cornhuskers",
    "Northwestern Wildcats",
    "Ohio State Buckeyes",
    "Oregon Ducks",
    "Penn State Nittany Lions",
    "Purdue Boilermakers",
    "Rutgers Scarlet Knights",
    "UCLA Bruins",
    "USC Trojans",
    "Washington Huskies",
    "Wisconsin Badgers"
  ],
  "SEC": [
    "Alabama",
    "Arkansas",
    "Auburn",
    "Florida",
    "Georgia",
    "Kentucky",
    "LSU",
    "Mississippi State",
    "Missouri",
    "Oklahoma",
    "Ole Miss",
    "South Carolina",
    "Tennessee",
    "Texas",
    "Texas A&M",
    "Vanderbilt"
  ],
  "ACC": [
    "Boston College",
    "California",
    "Clemson",
    "Duke",
    "Florida State",
    "Georgia Tech",
    "Louisville",
    "Miami",
    "North Carolina",
    "NC State",
    "Notre Dame",
    "Pittsburgh",
    "SMU",
    "Stanford",
    "Syracuse",
    "Virginia",
    "Virginia Tech",
    "Wake Forest"
  ],
  "Big 12": [
    "Arizona",
    "Arizona State",
    "Baylor",
    "BYU",
    "Cincinnati",
    "Colorado",
    "Houston",
    "Iowa State",
    "Kansas",
    "Kansas State",
    "Oklahoma State",
    "TCU",
    "Texas Tech",
    "UCF",
    "Utah",
    "West Virginia"
  ],
  "Big East": [
    "Butler Bulldogs",
    "Creighton Bluejays",
    "DePaul Blue Demons",
    "Georgetown Hoyas",
    "Marquette Golden Eagles",
    "Providence Friars",
    "Seton Hall Pirates",
    "St. John's Red Storm",
    "UConn Huskies",
    "Villanova Wildcats",
    "Xavier Musketeers"
  ],
  "NFL": [
    "Arizona Cardinals",
    "Atlanta Falcons",
    "Baltimore Ravens",
    "Buffalo Bills",
    "Carolina Panthers",
    "Chicago Bears",
    "Cincinnati Bengals",
    "Cleveland Browns",
    "Dallas Cowboys",
    "Denver Broncos",
    "Detroit Lions",
    "Green Bay Packers",
    "Houston Texans",
    "Indianapolis Colts",
    "Jacksonville Jaguars",
    "Kansas City Chiefs",
    "Las Vegas Raiders",
    "Los Angeles Chargers",
    "Los Angeles Rams",
    "Miami Dolphins",
    "Minnesota Vikings",
    "New England Patriots",
    "New Orleans Saints",
    "New York Giants",
    "New York Jets",
    "Philadelphia Eagles",
    "Pittsburgh Steelers",
    "San Francisco 49ers",
    "Seattle Seahawks",
    "Tampa Bay Buccaneers",
    "Tennessee Titans",
    "Washington Commanders"
  ],
  "NBA": [
    "Atlanta Hawks",
    "Boston Celtics",
    "Brooklyn Nets",
    "Charlotte Hornets",
    "Chicago Bulls",
    "Cleveland Cavaliers",
    "Dallas Mavericks",
    "Denver Nuggets",
    "Detroit Pistons",
    "Golden State Warriors",
    "Houston Rockets",
    "Indiana Pacers",
    "Los Angeles Clippers",
    "Los Angeles Lakers",
    "Memphis Grizzlies",
    "Miami Heat",
    "Milwaukee Bucks",
    "Minnesota Timberwolves",
    "New Orleans Pelicans",
    "New York Knicks",
    "Oklahoma City Thunder",
    "Orlando Magic",
    "Philadelphia 76ers",
    "Phoenix Suns",
    "Portland Trail Blazers",
    "Sacramento Kings",
    "San Antonio Spurs",
    "Toronto Raptors",
    "Utah Jazz",
    "Washington Wizards"
  ],
  "MLB": [
    "Baltimore Orioles",
    "Boston Red Sox",
    "Chicago White Sox",
    "Cleveland Guardians",
    "Detroit Tigers",
    "Houston Astros",
    "Kansas City Royals",
    "Los Angeles Angels",
    "Minnesota Twins",
    "New York Yankees",
    "Oakland Athletics",
    "Seattle Mariners",
    "Tampa Bay Rays",
    "Texas Rangers",
    "Toronto Blue Jays"
  ]
};

export default function GameScores() {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [homeConference, setHomeConference] = useState("");
  const [awayConference, setAwayConference] = useState("");
  const [isTeamMember, setIsTeamMember] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const authenticated = await base44.auth.isAuthenticated();
        if (authenticated) {
          setIsTeamMember(true);
        }
      } catch (error) {
        setIsTeamMember(false);
      }
    };
    checkAuth();
  }, []);

  const [formData, setFormData] = useState({
    home_team: "",
    away_team: "",
    home_score: 0,
    away_score: 0,
    sport: "CFB",
    event_date: new Date().toISOString().split('T')[0],
    status: "Final"
  });

  const { data: scores, isLoading } = useQuery({
    queryKey: ['scores'],
    queryFn: () => base44.entities.FinalScore.list("-event_date"),
    initialData: [],
  });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.FinalScore.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['scores'] });
      setOpen(false);
      resetForm();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.FinalScore.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['scores'] });
    },
  });

  const resetForm = () => {
    setHomeConference("");
    setAwayConference("");
    setFormData({
      home_team: "",
      away_team: "",
      home_score: 0,
      away_score: 0,
      sport: "CFB",
      event_date: new Date().toISOString().split('T')[0],
      status: "Final"
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    createMutation.mutate(formData);
  };

  const formatDate = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="min-h-screen p-4 md:p-6" style={{ backgroundColor: '#1a1a1a' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 md:mb-8">
          <div>
            <h1 className="text-xl md:text-3xl font-bold text-white mb-2">Game Scores</h1>
            <p className="text-sm md:text-base" style={{ color: '#b4d6e0' }}>
              Add and manage game scores
            </p>
          </div>
          
          {isTeamMember && (
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2" style={{ backgroundColor: '#b4d6e0', color: '#0f1f40' }}>
                <Plus className="w-4 h-4" />
                Add Score
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md" style={{ backgroundColor: '#1a1a1a', borderColor: '#2a2a2a' }}>
              <DialogHeader>
                <DialogTitle className="text-white">Add Game Score</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Home Team Selection */}
                <div>
                  <Label className="text-white mb-2 block">Home Team Conference *</Label>
                  <Select value={homeConference} onValueChange={(value) => { setHomeConference(value); setFormData({ ...formData, home_team: "" }); }}>
                    <SelectTrigger className="text-white" style={{ backgroundColor: '#2a2a2a', borderColor: '#3a3a3a' }}>
                      <SelectValue placeholder="Select conference" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.keys(conferenceTeams).map((conf) => (
                        <SelectItem key={conf} value={conf}>{conf}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {homeConference && conferenceTeams[homeConference].length > 0 && (
                  <div>
                    <Label className="text-white mb-2 block">Home Team *</Label>
                    <Select value={formData.home_team} onValueChange={(value) => setFormData({ ...formData, home_team: value })}>
                      <SelectTrigger className="text-white" style={{ backgroundColor: '#2a2a2a', borderColor: '#3a3a3a' }}>
                        <SelectValue placeholder="Select team" />
                      </SelectTrigger>
                      <SelectContent>
                        {conferenceTeams[homeConference].map((team) => (
                          <SelectItem key={team} value={team}>{team}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {homeConference && conferenceTeams[homeConference].length === 0 && (
                  <div>
                    <Label className="text-white mb-2 block">Home Team *</Label>
                    <Input
                      value={formData.home_team}
                      onChange={(e) => setFormData({ ...formData, home_team: e.target.value })}
                      required
                      placeholder="Enter team name"
                      className="text-white"
                      style={{ backgroundColor: '#2a2a2a', borderColor: '#3a3a3a' }}
                    />
                  </div>
                )}

                {/* Away Team Selection */}
                <div>
                  <Label className="text-white mb-2 block">Away Team Conference *</Label>
                  <Select value={awayConference} onValueChange={(value) => { setAwayConference(value); setFormData({ ...formData, away_team: "" }); }}>
                    <SelectTrigger className="text-white" style={{ backgroundColor: '#2a2a2a', borderColor: '#3a3a3a' }}>
                      <SelectValue placeholder="Select conference" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.keys(conferenceTeams).map((conf) => (
                        <SelectItem key={conf} value={conf}>{conf}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {awayConference && conferenceTeams[awayConference].length > 0 && (
                  <div>
                    <Label className="text-white mb-2 block">Away Team *</Label>
                    <Select value={formData.away_team} onValueChange={(value) => setFormData({ ...formData, away_team: value })}>
                      <SelectTrigger className="text-white" style={{ backgroundColor: '#2a2a2a', borderColor: '#3a3a3a' }}>
                        <SelectValue placeholder="Select team" />
                      </SelectTrigger>
                      <SelectContent>
                        {conferenceTeams[awayConference].map((team) => (
                          <SelectItem key={team} value={team}>{team}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {awayConference && conferenceTeams[awayConference].length === 0 && (
                  <div>
                    <Label className="text-white mb-2 block">Away Team *</Label>
                    <Input
                      value={formData.away_team}
                      onChange={(e) => setFormData({ ...formData, away_team: e.target.value })}
                      required
                      placeholder="Enter team name"
                      className="text-white"
                      style={{ backgroundColor: '#2a2a2a', borderColor: '#3a3a3a' }}
                    />
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-white mb-2 block">Home Score *</Label>
                    <Input
                      type="number"
                      value={formData.home_score}
                      onChange={(e) => setFormData({ ...formData, home_score: parseInt(e.target.value) || 0 })}
                      required
                      className="text-white"
                      style={{ backgroundColor: '#2a2a2a', borderColor: '#3a3a3a' }}
                    />
                  </div>
                  <div>
                    <Label className="text-white mb-2 block">Away Score *</Label>
                    <Input
                      type="number"
                      value={formData.away_score}
                      onChange={(e) => setFormData({ ...formData, away_score: parseInt(e.target.value) || 0 })}
                      required
                      className="text-white"
                      style={{ backgroundColor: '#2a2a2a', borderColor: '#3a3a3a' }}
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-white mb-2 block">Sport/League *</Label>
                  <Select value={formData.sport} onValueChange={(value) => setFormData({ ...formData, sport: value })}>
                    <SelectTrigger className="text-white" style={{ backgroundColor: '#2a2a2a', borderColor: '#3a3a3a' }}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="CFB">CFB</SelectItem>
                      <SelectItem value="CBB">CBB</SelectItem>
                      <SelectItem value="NFL">NFL</SelectItem>
                      <SelectItem value="NBA">NBA</SelectItem>
                      <SelectItem value="MLB">MLB</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-white mb-2 block">Game Date</Label>
                  <Input
                    type="date"
                    value={formData.event_date}
                    onChange={(e) => setFormData({ ...formData, event_date: e.target.value })}
                    className="text-white"
                    style={{ backgroundColor: '#2a2a2a', borderColor: '#3a3a3a' }}
                  />
                </div>

                <div>
                  <Label className="text-white mb-2 block">Status</Label>
                  <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                    <SelectTrigger className="text-white" style={{ backgroundColor: '#2a2a2a', borderColor: '#3a3a3a' }}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Final">Final</SelectItem>
                      <SelectItem value="Live">Live</SelectItem>
                      <SelectItem value="Scheduled">Scheduled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex justify-end gap-3 pt-4">
                  <Button type="button" variant="outline" onClick={() => setOpen(false)} style={{ borderColor: '#3a3a3a', color: '#b4d6e0' }}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={createMutation.isPending} style={{ backgroundColor: '#b4d6e0', color: '#0f1f40' }}>
                    {createMutation.isPending ? "Adding..." : "Add Score"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
          )}
        </div>

        {/* Scores List */}
        {isLoading ? (
          <div className="grid gap-4">
            {Array(3).fill(0).map((_, i) => (
              <Skeleton key={i} className="h-24 rounded-lg" style={{ backgroundColor: '#2a2a2a' }} />
            ))}
          </div>
        ) : scores.length > 0 ? (
          <div className="grid gap-4">
            {scores.map((score) => (
              <div
                key={score.id}
                className="p-4 md:p-6 rounded-xl border flex flex-col md:flex-row md:items-center justify-between gap-4"
                style={{ backgroundColor: '#222222', borderColor: '#2a2a2a' }}
              >
                <div className="flex items-center gap-4 md:gap-8">
                  {/* Teams and Score */}
                  <div className="flex items-center gap-4 md:gap-6">
                    <div className="text-center">
                      <p className="text-white font-bold text-lg md:text-xl">{score.home_team}</p>
                      <p className="text-3xl md:text-4xl font-bold" style={{ color: '#b4d6e0' }}>{score.home_score}</p>
                    </div>
                    <div className="text-2xl font-bold" style={{ color: '#808185' }}>vs</div>
                    <div className="text-center">
                      <p className="text-white font-bold text-lg md:text-xl">{score.away_team}</p>
                      <p className="text-3xl md:text-4xl font-bold" style={{ color: '#b4d6e0' }}>{score.away_score}</p>
                    </div>
                  </div>
                </div>

                {/* Meta Info */}
                <div className="flex flex-wrap items-center gap-3 text-sm" style={{ color: '#808185' }}>
                  <span className="px-2 py-1 rounded text-xs font-semibold" style={{ backgroundColor: '#b4d6e0', color: '#0f1f40' }}>
                    {score.sport}
                  </span>
                  <span>• {formatDate(score.event_date)}</span>
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${
                    score.status === 'Live' ? 'bg-red-500 text-white' : 
                    score.status === 'Scheduled' ? 'bg-yellow-500 text-yellow-900' : 
                    'bg-green-600 text-white'
                  }`}>
                    {score.status}
                  </span>
                </div>

                {/* Delete Button */}
                {isTeamMember && (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => deleteMutation.mutate(score.id)}
                    className="text-red-400 hover:text-red-300 hover:bg-red-900/20"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 rounded-xl border" style={{ backgroundColor: '#222222', borderColor: '#2a2a2a' }}>
            <Trophy className="w-12 h-12 mx-auto mb-4" style={{ color: '#808185' }} />
            <p className="text-lg text-white mb-2">No scores yet</p>
            <p style={{ color: '#808185' }}>Add your first game score to get started</p>
          </div>
        )}
      </div>
    </div>
  );
}