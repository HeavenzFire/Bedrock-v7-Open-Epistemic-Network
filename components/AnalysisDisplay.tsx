
import React from 'react';
import { AnalysisResult, Argument, Fallacy } from '../types';
import { PlusCircleIcon, MinusCircleIcon, ExclamationCircleIcon, LightBulbIcon, CheckCircleIcon } from './icons';

interface AnalysisDisplayProps {
  result: AnalysisResult;
}

const AnalysisSection: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode }> = ({ title, icon, children }) => (
    <div className="bg-brand-surface rounded-lg shadow-lg p-6">
        <div className="flex items-center mb-4">
            {icon}
            <h3 className="text-xl font-bold text-brand-text ml-3">{title}</h3>
        </div>
        <div className="space-y-4 text-brand-subtle">
            {children}
        </div>
    </div>
);

const ArgumentCard: React.FC<{ argument: Argument }> = ({ argument }) => (
    <div className="border-l-4 border-gray-600 pl-4 py-2 bg-gray-800/50 rounded-r-md">
        <p className="font-semibold text-brand-text">{argument.point}</p>
        {argument.evidence && <p className="text-sm mt-1 italic">"{argument.evidence}"</p>}
    </div>
);

const FallacyCard: React.FC<{ fallacy: Fallacy }> = ({ fallacy }) => (
    <div className="border-l-4 border-yellow-500 pl-4 py-2 bg-yellow-500/10 rounded-r-md">
        <p className="font-semibold text-yellow-400">{fallacy.name}</p>
        <p className="text-sm mt-1">{fallacy.explanation}</p>
    </div>
);


const AnalysisDisplay: React.FC<AnalysisDisplayProps> = ({ result }) => {
  return (
    <div className="max-w-5xl mx-auto p-4 space-y-8 animate-fade-in">
        <AnalysisSection title="Summary" icon={<LightBulbIcon className="w-7 h-7 text-brand-primary" />}>
            <p className="text-brand-text text-lg">{result.summary}</p>
        </AnalysisSection>

        <AnalysisSection title="Key Assumptions" icon={<LightBulbIcon className="w-7 h-7 text-brand-secondary" />}>
            <ul className="list-disc list-inside space-y-2">
                {result.keyAssumptions.map((assumption, index) => (
                    <li key={index}>{assumption}</li>
                ))}
            </ul>
        </AnalysisSection>

        <div className="grid md:grid-cols-2 gap-8">
            <AnalysisSection title="Arguments For" icon={<PlusCircleIcon className="w-7 h-7 text-green-400" />}>
                {result.argumentsFor.length > 0 ? result.argumentsFor.map((arg, index) => (
                    <ArgumentCard key={index} argument={arg} />
                )) : <p>No direct supporting arguments identified.</p>}
            </AnalysisSection>
            
            <AnalysisSection title="Arguments Against" icon={<MinusCircleIcon className="w-7 h-7 text-red-400" />}>
                {result.argumentsAgainst.length > 0 ? result.argumentsAgainst.map((arg, index) => (
                    <ArgumentCard key={index} argument={arg} />
                )) : <p>No direct counter-arguments or weaknesses identified.</p>}
            </AnalysisSection>
        </div>

        {result.logicalFallacies.length > 0 && (
            <AnalysisSection title="Potential Logical Fallacies" icon={<ExclamationCircleIcon className="w-7 h-7 text-yellow-400" />}>
                {result.logicalFallacies.map((fallacy, index) => (
                    <FallacyCard key={index} fallacy={fallacy} />
                ))}
            </AnalysisSection>
        )}
        
        <AnalysisSection title="Conclusion" icon={<CheckCircleIcon className="w-7 h-7 text-indigo-400" />}>
            <p className="text-brand-text">{result.conclusion}</p>
        </AnalysisSection>
    </div>
  );
};

export default AnalysisDisplay;
