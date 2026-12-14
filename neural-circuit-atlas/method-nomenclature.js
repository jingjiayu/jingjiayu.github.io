// Canonical display labels; legacy aliases preserve index-based classifications and historic data.
window.METHOD_LABEL_ALIASES={
 'Electrophysiology':'Electrophysiological recording',
 'Optical activity recording':'Optical recording of neural activity',
 'Neural tract tracing':'Neuroanatomical tract-tracing techniques'
};
const methodLabel=s=>window.METHOD_LABEL_ALIASES[s]||s;
window.ATLAS_TAXONOMY.methods=window.ATLAS_TAXONOMY.methods.map(methodLabel);
const methodPapers=[...(window.CIRCUIT_PAPERS||[]),...(window.CANDIDATE_REVIEW_BATCH||[]),...(window.CANDIDATE_CONTENT_SUMMARIES||[]),...(window.REVIEW_EXCLUSIONS||[])];
for(const p of methodPapers){if(p.methods)p.methods=[...new Set(p.methods.map(methodLabel))];if(p.methodsText)for(const [oldName,newName] of Object.entries(window.METHOD_LABEL_ALIASES))p.methodsText=p.methodsText.split(oldName).join(newName);}
const oldCandidateClassifier=window.classifyCandidateTaxonomy;
if(oldCandidateClassifier)window.classifyCandidateTaxonomy=p=>{const x=oldCandidateClassifier(p);return {...x,methods:(x.methods||[]).map(methodLabel)};};
const descriptions={
 'Electrophysiological recording':'Electrical measurement of cells or populations: patch clamp, extracellular units, multi-electrode arrays, Neuropixels, LFP, EEG/ECoG and relevant peripheral recordings. In vivo/ex vivo/in vitro describes preparation, not an exclusive recording technology; patch clamp can also be performed in vivo. Related MeSH: Electrophysiology; Patch-Clamp Techniques; Electroencephalography.',
 'Optical recording of neural activity':'Calcium/voltage imaging, fiber photometry and fluorescent neurotransmitter sensors. Editorial umbrella informed by Optical Imaging and fluorescence-microscopy terminology; not a single verbatim MeSH heading. Optical readouts are not automatically direct spike measurements. Structural fluorescence alone is excluded.',
 'Neuroanatomical tract-tracing techniques':'MeSH-aligned anatomical tracing: anterograde, retrograde and transsynaptic viral/chemical tracers, including local and peripheral pathways. Tract tracing maps anatomical pathways; circuit mapping is broader and may include physiological connectivity and perturbation. DTI tractography is classified under MRI, not tracer injection. Tracer labeling alone does not establish synaptic strength or behavioral causality.',
 'Electron microscopy and connectomics':'Editorial combined filter, not synonyms: EM provides ultrastructure; connectomics maps/reconstructs or analyzes connectivity and can use non-EM data. The individual study note must specify acquisition modality and measured versus predicted connectivity. Related MeSH: Microscopy, Electron; Connectome. Transcriptomic coexpression or spatial proximity alone does not establish a measured synapse.',
 'MRI and functional neuroimaging':'In this index, MRI-based structural imaging, fMRI and diffusion MRI/tractography. Related MeSH: Magnetic Resonance Imaging; Functional Neuroimaging; Diffusion Tensor Imaging. Tractography is an inference, distinct from injected anatomical tracers; functional connectivity is not direct axonal connectivity.',
 'Computational modeling and analysis':'Biologically constrained circuit models, dynamical systems, decoding, representational and connectome analyses. Editorial grouping related to Models, Biological and Models, Theoretical; not every routine statistical test qualifies. Model perturbations are distinguished from biological interventions.',
 'Genetic and molecular methods':'Genetic targeting/perturbation, gene-expression profiling, transcriptomics and molecular assays. Related MeSH: Genetic Techniques; Gene Expression Profiling; Sequence Analysis, RNA. Expression-inferred communication is explicitly distinguished from measured connections.',
 'Histology and structural imaging':'Histology, immunohistochemistry, light-microscopic morphology, fMOST and structural fluorescence. Related MeSH: Histological Techniques; Immunohistochemistry; Microscopy, Fluorescence. Structural imaging is distinguished from activity recording.',
 'Behavioral assays':'Actual behavioral tasks and quantitative behavioral measurements; related MeSH: Behavior Observation Techniques and relevant task-specific headings. Human cognitive testing is included with its preparation specified; model tasks and reuse of old datasets do not automatically count as new behavioral assays.',
 'Pharmacological perturbation':'Drug/receptor/peptide manipulation with relevant neural or behavioral readouts. Editorial intervention category; not a single official MeSH heading. DREADDs are additionally classified as Chemogenetics when genetically targeted receptor control is actually used.',
 'Physical stimulation':'MeSH-aligned umbrella for electrical, magnetic, acoustic and other physical interventions. Specify TMS, electrical stimulation, ultrasound, electroacupuncture, etc. in the study note. Optogenetic interventions retain their separate label.',
 'Optogenetics':'Official MeSH heading: Optogenetics. Actual genetically targeted light-based perturbation; calcium/voltage imaging alone does not qualify.',
 'Chemogenetics':'Official MeSH heading since 2025: Chemogenetics. Genetically engineered cell control using chemical ligands, including DREADDs; ordinary drug administration alone does not qualify.'
};
window.TAXONOMY_GUIDE.methods=window.TAXONOMY_GUIDE.methods.map(([name,desc])=>{const label=methodLabel(name);return [label,descriptions[label]||desc];});
window.TAXONOMY_GUIDE.references.push(
 {label:'NLM MeSH · Optogenetics (D062308)',url:'https://www.ncbi.nlm.nih.gov/mesh/D062308'},
 {label:'NLM MeSH · Chemogenetics (D000098972)',url:'https://meshb.nlm.nih.gov/record/ui?ui=D000098972'},
 {label:'NLM MeSH · Patch-Clamp Techniques (D018408)',url:'https://www.ncbi.nlm.nih.gov/mesh/68018408'},
 {label:'NLM MeSH · Connectome (D063132)',url:'https://www.ncbi.nlm.nih.gov/mesh/68063132'},
 {label:'NLM MeSH · Neuroanatomical Tract-Tracing Techniques lookup',url:'https://www.ncbi.nlm.nih.gov/mesh/?term=Neuroanatomical%20Tract-Tracing%20Techniques'}
);
