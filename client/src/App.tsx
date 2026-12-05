import { useEffect, useState } from 'react';
import { AwarenessCenter } from './components/AwarenessCenter';
import { Footer } from './components/Footer';
import { LandingPage } from './components/LandingPage';
import { Navbar, type ActiveTab } from './components/Navbar';
import { ResultsDashboard } from './components/ResultsDashboard';
import { ScamAnalyzer } from './components/ScamAnalyzer';
import { UrlChecker } from './components/UrlChecker';
import type { SampleScenario } from './data/samples';
import { analyzeSuspiciousContent, fetchHealthStatus } from './services/api';
import type {
  CategoryHint,
  ChannelType,
  HealthStatus,
  ScamAnalysisResult,
} from './types/scam';

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('landing');
  const [health, setHealth] = useState<HealthStatus | null>(null);

  // Analyzer state
  const [content, setContent] = useState('');
  const [channel, setChannel] = useState<ChannelType>('sms_whatsapp');
  const [categoryHint, setCategoryHint] = useState<CategoryHint>('auto');
  const [senderInfo, setSenderInfo] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<ScamAnalysisResult | null>(null);
  const [analyzedSnapshot, setAnalyzedSnapshot] = useState('');

  // URL Checker handoff state
  const [urlToInspect, setUrlToInspect] = useState('');

  useEffect(() => {
    fetchHealthStatus()
      .then(setHealth)
      .catch(() => setHealth(null));
  }, []);

  const navigateTo = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const runAnalysis = async (payload: {
    content: string;
    channel: ChannelType;
    categoryHint: CategoryHint;
    senderInfo: string;
  }) => {
    setLoading(true);
    setError(null);
    try {
      const result = await analyzeSuspiciousContent({
        content: payload.content,
        channel: payload.channel,
        categoryHint: payload.categoryHint,
        senderInfo: payload.senderInfo || undefined,
      });
      setAnalyzedSnapshot(payload.content);
      setAnalysisResult(result);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to analyze submission right now.',
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSelectSampleAndAnalyze = (sample: SampleScenario) => {
    setContent(sample.content);
    setChannel(sample.channel);
    setCategoryHint(sample.categoryHint);
    setSenderInfo(sample.senderInfo);
    setAnalysisResult(null);
    navigateTo('analyzer');
    void runAnalysis({
      content: sample.content,
      channel: sample.channel,
      categoryHint: sample.categoryHint,
      senderInfo: sample.senderInfo,
    });
  };

  const handleAnalyzeAnother = () => {
    setAnalysisResult(null);
    setError(null);
    navigateTo('analyzer');
  };

  const handleInspectUrlFromResult = (url: string) => {
    setUrlToInspect(url);
    navigateTo('url-checker');
  };

  return (
    <div className="cyber-grid-bg flex min-h-screen flex-col text-white">
      <Navbar activeTab={activeTab} onNavigate={navigateTo} health={health} />

      <main className="flex-1">
        {activeTab === 'landing' && (
          <LandingPage
            onStartAnalyzer={() => navigateTo('analyzer')}
            onRunSample={handleSelectSampleAndAnalyze}
            onNavigate={navigateTo}
          />
        )}

        {activeTab === 'analyzer' &&
          (analysisResult ? (
            <ResultsDashboard
              submittedContent={analyzedSnapshot}
              result={analysisResult}
              onAnalyzeAnother={handleAnalyzeAnother}
              onInspectUrl={handleInspectUrlFromResult}
            />
          ) : (
            <ScamAnalyzer
              content={content}
              channel={channel}
              categoryHint={categoryHint}
              senderInfo={senderInfo}
              loading={loading}
              error={error}
              onChangeContent={setContent}
              onChangeChannel={setChannel}
              onChangeCategory={setCategoryHint}
              onChangeSenderInfo={setSenderInfo}
              onSubmit={() =>
                void runAnalysis({ content, channel, categoryHint, senderInfo })
              }
              onSelectSample={handleSelectSampleAndAnalyze}
              onClear={() => {
                setContent('');
                setSenderInfo('');
                setCategoryHint('auto');
                setError(null);
              }}
            />
          ))}

        {activeTab === 'url-checker' && <UrlChecker initialUrl={urlToInspect} />}

        {activeTab === 'awareness' && (
          <AwarenessCenter onTestSample={handleSelectSampleAndAnalyze} />
        )}
      </main>

      <Footer onNavigate={navigateTo} />
    </div>
  );
}

export default App;
