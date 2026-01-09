"use client";
import { useState, useEffect } from 'react';
import { ScatterChart, Scatter, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid, ZAxis } from 'recharts';
import SettingsModal from '@/components/SettingsModal';

// Loading Spinner Component
function LoadingSpinner({ message = "Loading..." }) {
  return (
    <div className="fixed inset-0 bg-white/90 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="text-center">
        <div className="inline-block w-16 h-16 border-4 border-orange-200 border-t-orange-600 rounded-full spinner mb-4"></div>
        <div className="text-xl font-serif text-gray-700">{message}</div>
      </div>
    </div>
  );
}

export default function Home() {
  const [activeTab, setActiveTab] = useState('market');
  const [loading, setLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [userApiKey, setUserApiKey] = useState('');

  // Check for saved API key on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('openai_api_key');
      if (saved) setUserApiKey(saved);
    }
  }, []);

  // --- TAB 1: MARKET OVERVIEW ---
  const [marketData, setMarketData] = useState(null);
  const [selectedLeadPlatform, setSelectedLeadPlatform] = useState('All');

  const loadMarketOverview = async () => {
    setLoading(true);
    const res = await fetch('/api/scout', {
      method: 'POST',
      body: JSON.stringify({ 
        action: 'market_overview',
        apiKey: userApiKey 
      })
    });
    const data = await res.json();
    setMarketData(data);
    setLoading(false);
  };

  // --- TAB 2: NICHE SCOUT ---
  const [nicheInput, setNicheInput] = useState('');
  const [scoutData, setScoutData] = useState(null);

  const searchNiche = async () => {
    setLoading(true);
    const res = await fetch('/api/scout', {
      method: 'POST',
      body: JSON.stringify({ 
        action: 'niche_scout', 
        niche: nicheInput,
        apiKey: userApiKey 
      })
    });
    const data = await res.json();
    setScoutData(data);
    setLoading(false);
  };

  // --- TAB 3: CREATOR CONVERTER ---
  const [urlInput, setUrlInput] = useState('');
  const [convertData, setConvertData] = useState(null);

  const analyzeCreator = async () => {
    setLoading(true);
    const res = await fetch('/api/scout', {
      method: 'POST',
      body: JSON.stringify({ 
        action: 'convert_creator', 
        url: urlInput,
        apiKey: userApiKey 
      })
    });
    const data = await res.json();
    setConvertData(data);
    setLoading(false);
  };

  // Filter leads by platform
  const filteredLeads = marketData?.leads?.filter(lead => 
    selectedLeadPlatform === 'All' || lead.platform === selectedLeadPlatform
  ) || [];

  const platformOptions = ['All', 'YouTube', 'Blog', 'Medium', 'LinkedIn', 'Magazine'];

  // CSV Export Function
  const exportToCSV = () => {
    const csv = [
      ['Creator', 'Platform', 'Audience', 'Revenue Potential', 'Priority', 'Rationale'].join(','),
      ...filteredLeads.map(lead => 
        [lead.name, lead.platform, lead.audience_size, lead.estimated_revenue_potential, lead.contact_priority, `"${lead.reasoning}"`].join(',')
      )
    ].join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'substack-leads.csv';
    a.click();
  };

  return (
    <>
      {loading && <LoadingSpinner message="Analyzing market data..." />}
      
      <div className="min-h-screen bg-[#FAFAFA]">
        {/* HEADER - Substack Style */}
        <header className="bg-white border-b border-gray-200">
          <div className="max-w-[1400px] mx-auto px-8 py-8 flex justify-between items-start">
            <div>
              <h1 className="text-5xl font-serif font-bold text-gray-900 mb-2">Substack Atlas</h1>
              <p className="text-lg text-gray-600 font-light">Partnership Intelligence & Market Analysis</p>
            </div>
            <button
              onClick={() => setShowSettings(true)}
              className="text-sm text-gray-600 hover:text-gray-900 flex items-center gap-2 px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
            >
              ⚙️ API Settings
            </button>
          </div>
        </header>

        {/* TABS - Substack Style */}
        <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="max-w-[1400px] mx-auto px-8">
            <div className="flex gap-8">
              <button 
                onClick={() => setActiveTab('market')}
                className={`py-4 font-medium text-sm transition border-b-2 ${activeTab === 'market' ? 'border-orange-600 text-gray-900' : 'border-transparent text-gray-500 hover:text-gray-900'}`}
              >
                Market Intelligence
              </button>
              <button 
                onClick={() => setActiveTab('scout')}
                className={`py-4 font-medium text-sm transition border-b-2 ${activeTab === 'scout' ? 'border-orange-600 text-gray-900' : 'border-transparent text-gray-500 hover:text-gray-900'}`}
              >
                Niche Scout
              </button>
              <button 
                onClick={() => setActiveTab('convert')}
                className={`py-4 font-medium text-sm transition border-b-2 ${activeTab === 'convert' ? 'border-orange-600 text-gray-900' : 'border-transparent text-gray-500 hover:text-gray-900'}`}
              >
                Creator Converter
              </button>
            </div>
          </div>
        </div>

        {/* CONTENT */}
        <div className="max-w-[1400px] mx-auto px-8 py-12">
          
          {/* ==================== TAB 1: MARKET INTELLIGENCE ==================== */}
          {activeTab === 'market' && (
            <div className="space-y-12">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-4xl font-serif font-bold text-gray-900 mb-2">Market Intelligence Dashboard</h2>
                  <p className="text-lg text-gray-600">Comprehensive analysis of content market dynamics</p>
                </div>
                <button 
                  onClick={loadMarketOverview}
                  disabled={loading}
                  className="bg-orange-600 text-white px-8 py-3 rounded-md font-medium hover:bg-orange-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Generate Report
                </button>
              </div>

              {marketData && (
                <div className="space-y-12">
                  
                  {/* SECTION 1: MARKET POSITIONING SCATTER PLOT */}
                  <div className="bg-white p-8 rounded border border-gray-200">
                    <div className="mb-8">
                      <h3 className="text-3xl font-serif font-bold text-gray-900 mb-2">Market Positioning Analysis</h3>
                      <p className="text-gray-600">External supply vs. Substack penetration · Bubble size indicates willingness to pay</p>
                    </div>
                    <div style={{ width: '100%', height: '500px' }}>
                      <ResponsiveContainer>
                        <ScatterChart margin={{ top: 20, right: 20, bottom: 60, left: 60 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                          <XAxis 
                            type="number" 
                            dataKey="external_supply" 
                            name="External Creators" 
                            label={{ value: 'External Supply', position: 'bottom', offset: 40, style: { fontFamily: 'Inter', fontSize: 12 } }}
                            tick={{fontSize: 11, fontFamily: 'Inter'}}
                          />
                          <YAxis 
                            type="number" 
                            dataKey="substack_supply" 
                            name="Substack Creators"
                            label={{ value: 'Substack Supply', angle: -90, position: 'left', offset: 40, style: { fontFamily: 'Inter', fontSize: 12 } }}
                            tick={{fontSize: 11, fontFamily: 'Inter'}}
                          />
                          <ZAxis type="number" dataKey="willingness_to_pay" range={[50, 1000]} />
                          <Tooltip 
                            cursor={{ strokeDasharray: '3 3' }}
                            content={({ active, payload }) => {
                              if (active && payload && payload.length) {
                                const data = payload[0].payload;
                                return (
                                  <div className="bg-white p-4 border border-gray-300 rounded shadow-lg font-sans">
                                    <p className="font-bold text-gray-900 mb-2">{data.topic}</p>
                                    <p className="text-sm text-gray-600">External: {data.external_supply.toLocaleString()}</p>
                                    <p className="text-sm text-gray-600">Substack: {data.substack_supply.toLocaleString()}</p>
                                    <p className="text-sm text-green-600 font-semibold mt-1">WTP: ${data.willingness_to_pay}/mo</p>
                                    <p className="text-sm text-orange-600 font-semibold">Opportunity: {data.opportunity_score}/100</p>
                                  </div>
                                );
                              }
                              return null;
                            }}
                          />
                          <Scatter data={marketData.market_positioning} fill="#FF6719">
                            {marketData.market_positioning?.map((entry, index) => (
                              <Cell 
                                key={`cell-${index}`} 
                                fill={entry.opportunity_score > 70 ? '#22c55e' : entry.opportunity_score > 40 ? '#f97316' : '#ef4444'}
                                opacity={0.8}
                              />
                            ))}
                          </Scatter>
                        </ScatterChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="mt-6 flex gap-6 justify-center text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        <span className="text-gray-600">High Opportunity (70+)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                        <span className="text-gray-600">Medium (40-70)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <span className="text-gray-600">Saturated (&lt;40)</span>
                      </div>
                    </div>
                  </div>

                  {/* SECTION 2: UNDERSERVED CATEGORIES */}
                  <div className="bg-white p-8 rounded border border-gray-200">
                    <div className="mb-8">
                      <h3 className="text-3xl font-serif font-bold text-gray-900 mb-2">Underserved Categories</h3>
                      <p className="text-gray-600">Largest supply gaps represent highest acquisition opportunities</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {marketData.underserved_categories?.map((cat, i) => (
                        <div key={i} className="border border-green-200 bg-green-50/50 p-6 rounded">
                          <div className="text-xl font-serif font-bold text-gray-900 mb-4">{cat.category}</div>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">External creators</span>
                              <span className="font-mono font-semibold">{cat.external_creators.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Substack creators</span>
                              <span className="font-mono font-semibold">{cat.substack_creators}</span>
                            </div>
                            <div className="pt-3 border-t border-green-200 mt-3">
                              <div className="text-green-700 font-semibold mb-1">{cat.supply_gap}</div>
                              <div className="text-gray-600">{cat.avg_pricing}</div>
                              <div className="text-xs text-gray-500 mt-2">{cat.audience_quality}</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* SECTION 3: TOP OPPORTUNITIES */}
                  <div className="grid md:grid-cols-3 gap-6">
                    {marketData.top_opportunities?.map((opp, i) => (
                      <div key={i} className="bg-orange-50/50 p-8 rounded border border-orange-200">
                        <div className="text-2xl font-serif font-bold text-gray-900 mb-6">{opp.vertical}</div>
                        <div className="space-y-4">
                          <div>
                            <div className="text-xs text-gray-500 uppercase font-semibold mb-1">Market Size</div>
                            <div className="text-3xl font-serif font-bold text-orange-600">{opp.market_size}</div>
                          </div>
                          <div>
                            <div className="text-xs text-gray-500 uppercase font-semibold mb-1">Penetration</div>
                            <div className="text-lg font-semibold">{opp.current_penetration}</div>
                          </div>
                          <div>
                            <div className="text-xs text-gray-500 uppercase font-semibold mb-1">Growth</div>
                            <div className="text-lg font-semibold text-green-600">{opp.growth_trajectory}</div>
                          </div>
                          <div className="pt-4 border-t border-orange-200">
                            <div className="text-xs text-gray-600 font-semibold mb-2">Ideal Creator Profile</div>
                            <div className="text-sm text-gray-700 leading-relaxed">{opp.ideal_creator_profile}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* SECTION 4: LEAD DATABASE */}
                  <div className="bg-white rounded border border-gray-200 overflow-hidden">
                    <div className="bg-gray-50 px-8 py-6 border-b border-gray-200">
                      <div className="flex justify-between items-center">
                        <div>
                          <h3 className="text-2xl font-serif font-bold text-gray-900">Acquisition Lead Database</h3>
                          <p className="text-gray-600 mt-1">{filteredLeads.length} high-value targets identified</p>
                        </div>
                        <div className="flex gap-2">
                          {platformOptions.map(platform => (
                            <button
                              key={platform}
                              onClick={() => setSelectedLeadPlatform(platform)}
                              className={`px-4 py-2 rounded text-sm font-medium transition ${
                                selectedLeadPlatform === platform 
                                  ? 'bg-orange-600 text-white' 
                                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                              }`}
                            >
                              {platform}
                            </button>
                          ))}
                          <button
                            onClick={exportToCSV}
                            className="bg-green-600 text-white px-4 py-2 rounded text-sm font-medium hover:bg-green-700 ml-2"
                          >
                            Export CSV
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="max-h-[600px] overflow-y-auto">
                      <table className="w-full">
                        <thead className="bg-gray-50 border-b border-gray-200 sticky top-0">
                          <tr>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Creator</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Platform</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Audience</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Revenue Potential</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Priority</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Rationale</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredLeads.map((lead, i) => (
                            <tr key={i} className="border-b border-gray-100 hover:bg-orange-50/50 transition">
                              <td className="px-6 py-4">
                                <div className="font-semibold text-gray-900">{lead.name}</div>
                                <div className="text-sm text-gray-600">{lead.content_focus}</div>
                              </td>
                              <td className="px-6 py-4">
                                <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium">
                                  {lead.platform}
                                </span>
                              </td>
                              <td className="px-6 py-4 font-mono text-sm text-gray-700">{lead.audience_size}</td>
                              <td className="px-6 py-4 font-mono font-semibold text-green-700">{lead.estimated_revenue_potential}</td>
                              <td className="px-6 py-4">
                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                  lead.contact_priority === 'High' ? 'bg-red-100 text-red-800' :
                                  lead.contact_priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                                  'bg-gray-100 text-gray-600'
                                }`}>
                                  {lead.contact_priority}
                                </span>
                              </td>
                              <td className="px-6 py-4 text-sm text-gray-600 max-w-md">{lead.reasoning}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ==================== TAB 2: NICHE SCOUT ==================== */}
          {activeTab === 'scout' && (
            <div className="space-y-12">
              <div className="bg-white p-8 rounded border border-gray-200">
                <h2 className="text-3xl font-serif font-bold mb-6">Deep Dive: Niche Analysis</h2>
                <div className="flex gap-4">
                  <input 
                    className="flex-1 p-4 border border-gray-300 rounded outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 text-lg"
                    placeholder="Enter niche (e.g., Formula 1, Sustainable Fashion, Local Journalism)"
                    value={nicheInput}
                    onChange={(e) => setNicheInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && searchNiche()}
                  />
                  <button 
                    onClick={searchNiche}
                    disabled={loading}
                    className="bg-orange-600 text-white px-12 py-4 rounded font-medium hover:bg-orange-700 transition disabled:opacity-50"
                  >
                    Scout Creators
                  </button>
                </div>
              </div>

              {scoutData && (
                <div className="space-y-12">
                  {/* MARKET OVERVIEW */}
                  <div className="grid md:grid-cols-4 gap-6">
                    <div className="bg-white p-6 rounded border border-gray-200">
                      <div className="text-xs text-gray-500 uppercase font-semibold mb-2">Market Size</div>
                      <div className="text-3xl font-serif font-bold text-gray-900">{scoutData.market_size?.total_addressable_market}</div>
                      <div className="text-sm text-gray-600 mt-2">Penetration: {scoutData.market_size?.penetration_rate}</div>
                    </div>
                    <div className="bg-white p-6 rounded border border-gray-200">
                      <div className="text-xs text-gray-500 uppercase font-semibold mb-2">Avg Price</div>
                      <div className="text-3xl font-serif font-bold text-green-600">{scoutData.pricing_analysis?.avg_price_point}</div>
                      <div className="text-sm text-gray-600 mt-2">WTP: {scoutData.pricing_analysis?.willingness_to_pay}</div>
                    </div>
                    <div className="bg-white p-6 rounded border border-gray-200">
                      <div className="text-xs text-gray-500 uppercase font-semibold mb-2">Total Creators</div>
                      <div className="text-3xl font-serif font-bold text-gray-900">{scoutData.market_size?.current_creators}</div>
                      <div className="text-sm text-gray-600 mt-2">Substack: {scoutData.market_size?.substack_creators}</div>
                    </div>
                    <div className="bg-white p-6 rounded border border-gray-200">
                      <div className="text-xs text-gray-500 uppercase font-semibold mb-2">Churn</div>
                      <div className="text-3xl font-serif font-bold text-orange-600">{scoutData.pricing_analysis?.churn_estimate}</div>
                      <div className="text-sm text-gray-600 mt-2">Monthly</div>
                    </div>
                  </div>

                  {/* ANALYSIS */}
                  <div className="bg-blue-50/50 p-6 rounded border border-blue-200">
                    <div className="text-sm font-semibold text-blue-700 uppercase mb-2">Market Intelligence</div>
                    <p className="text-blue-900 text-lg leading-relaxed">{scoutData.analysis}</p>
                  </div>

                  {/* SUBCATEGORIES CHART */}
                  <div className="bg-white p-8 rounded border border-gray-200">
                    <h3 className="text-2xl font-serif font-bold mb-6">Subcategory Opportunities</h3>
                    <div style={{ width: '100%', height: '350px' }}>
                      <ResponsiveContainer>
                        <BarChart data={scoutData.subcategories}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                          <XAxis dataKey="label" tick={{fontSize: 12}} />
                          <YAxis />
                          <Tooltip />
                          <Bar dataKey="opportunity_score" radius={[8, 8, 0, 0]}>
                            {scoutData.subcategories?.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.opportunity_score > 70 ? '#22c55e' : '#FF6719'} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* TARGET CREATORS */}
                  <div className="bg-white rounded border border-gray-200 overflow-hidden">
                    <div className="bg-gray-50 px-8 py-6 border-b border-gray-200">
                      <h3 className="text-2xl font-serif font-bold">Priority Targets ({scoutData.target_creators?.length})</h3>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-gray-50 border-b border-gray-200">
                          <tr>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Creator</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Platform</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Audience</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Engagement</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Fit</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">LTV</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Outreach Angle</th>
                          </tr>
                        </thead>
                        <tbody>
                          {scoutData.target_creators?.map((creator, i) => (
                            <tr key={i} className="border-b border-gray-100 hover:bg-orange-50/50 transition">
                              <td className="px-6 py-4">
                                <div className="font-semibold text-gray-900">{creator.name}</div>
                                <div className="text-sm text-gray-600">{creator.content_style}</div>
                              </td>
                              <td className="px-6 py-4">
                                <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium">
                                  {creator.platform}
                                </span>
                              </td>
                              <td className="px-6 py-4 font-mono text-sm">{creator.followers}</td>
                              <td className="px-6 py-4 font-mono text-sm text-green-600">{creator.engagement_rate}</td>
                              <td className="px-6 py-4">
                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                  creator.fit_score > 80 ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                }`}>
                                  {creator.fit_score}/100
                                </span>
                              </td>
                              <td className="px-6 py-4 font-mono font-semibold text-gray-900">{creator.estimated_ltv}</td>
                              <td className="px-6 py-4 text-sm text-gray-600 max-w-xs italic">"{creator.outreach_angle}"</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ==================== TAB 3: CREATOR CONVERTER ==================== */}
          {activeTab === 'convert' && (
            <div className="space-y-12">
              <div className="bg-white p-8 rounded border border-gray-200">
                <h2 className="text-3xl font-serif font-bold mb-4">Creator Migration Analyzer</h2>
                <p className="text-gray-600 mb-6">Analyze any creator's URL to estimate Substack migration value</p>
                <div className="flex gap-4">
                  <input 
                    className="flex-1 p-4 border border-gray-300 rounded outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 text-lg"
                    placeholder="https://youtube.com/@creator or https://blog.example.com"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && analyzeCreator()}
                  />
                  <button 
                    onClick={analyzeCreator}
                    disabled={loading}
                    className="bg-orange-600 text-white px-12 py-4 rounded font-medium hover:bg-orange-700 transition disabled:opacity-50"
                  >
                    Analyze
                  </button>
                </div>
              </div>

              {convertData && (
                <div className="grid lg:grid-cols-3 gap-8">
                  {/* LEFT: METRICS */}
                  <div className="space-y-6">
                    <div className="bg-orange-50/50 p-6 rounded border border-orange-200">
                      <div className="text-xs text-orange-700 uppercase font-semibold mb-2">Fit Score</div>
                      <div className="text-5xl font-serif font-bold text-orange-600">{convertData.migration_analysis?.fit_score}</div>
                      <div className="text-sm text-gray-600 mt-2">out of 100</div>
                    </div>

                    <div className="bg-white p-6 rounded border border-gray-200">
                      <div className="text-xs text-gray-500 uppercase font-semibold mb-3">Profile</div>
                      <div className="space-y-3 text-sm">
                        <div>
                          <div className="text-gray-500">Platform</div>
                          <div className="font-semibold text-gray-900">{convertData.creator_profile?.current_platform}</div>
                        </div>
                        <div>
                          <div className="text-gray-500">Audience</div>
                          <div className="font-semibold text-gray-900">{convertData.creator_profile?.estimated_audience}</div>
                        </div>
                        <div>
                          <div className="text-gray-500">Quality</div>
                          <div className="font-semibold text-gray-900">{convertData.creator_profile?.content_quality}</div>
                        </div>
                        <div>
                          <div className="text-gray-500">Engagement</div>
                          <div className="font-semibold text-green-600">{convertData.creator_profile?.audience_engagement}</div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-green-50/50 p-6 rounded border border-green-200">
                      <div className="text-xs text-green-700 uppercase font-semibold mb-2">Revenue</div>
                      <div className="text-3xl font-serif font-bold text-green-600 mb-3">
                        {convertData.financial_projection?.substack_projection}
                      </div>
                      <div className="text-xs text-gray-600 space-y-1">
                        <div>Current: {convertData.financial_projection?.current_revenue_estimate}</div>
                        <div className="font-mono text-xs bg-white p-2 rounded border border-green-200 mt-2">
                          {convertData.financial_projection?.revenue_breakdown?.calculation}
                        </div>
                        <div className="pt-2 border-t border-green-200 mt-2 font-semibold">
                          24mo LTV: {convertData.financial_projection?.ltv_estimate}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* RIGHT: ANALYSIS */}
                  <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white p-8 rounded border border-gray-200">
                      <h3 className="text-4xl font-serif font-bold text-gray-900 mb-6">{convertData.creator_profile?.name}</h3>
                      
                      <div className="mb-6">
                        <div className="text-sm font-semibold text-gray-500 uppercase mb-3">Content Categories</div>
                        <div className="flex flex-wrap gap-2">
                          {convertData.content_categories?.map((cat, i) => (
                            <span key={i} className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium">
                              {cat}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6 mb-6">
                        <div className="bg-green-50/50 p-6 rounded border border-green-200">
                          <div className="text-sm font-semibold text-green-700 uppercase mb-3">Strengths</div>
                          <ul className="space-y-2">
                            {convertData.migration_analysis?.strengths?.map((s, i) => (
                              <li key={i} className="text-sm text-green-900 flex items-start">
                                <span className="text-green-600 mr-2">✓</span>
                                {s}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="bg-yellow-50/50 p-6 rounded border border-yellow-200">
                          <div className="text-sm font-semibold text-yellow-700 uppercase mb-3">Considerations</div>
                          <ul className="space-y-2">
                            {convertData.migration_analysis?.concerns?.map((c, i) => (
                              <li key={i} className="text-sm text-yellow-900 flex items-start">
                                <span className="text-yellow-600 mr-2">⚠</span>
                                {c}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="bg-gray-900 text-white p-6 rounded mb-6">
                        <div className="text-xs text-gray-300 uppercase font-semibold mb-3">Migration Strategy</div>
                        <p className="text-lg leading-relaxed">{convertData.migration_analysis?.recommended_strategy}</p>
                      </div>

                      <div className="bg-orange-50/50 p-6 rounded border border-orange-200">
                        <div className="text-sm font-semibold text-orange-800 uppercase mb-2">Email Opener</div>
                        <p className="text-orange-900 text-lg italic">"{convertData.migration_analysis?.outreach_email_hook}"</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <SettingsModal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        currentKey={userApiKey}
        onSave={setUserApiKey}
      />
    </>
  );
}