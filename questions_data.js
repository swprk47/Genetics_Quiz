const quizData = {
    "Chapter 20": [
        {
            "q": "If 10 people is heterozygous for the variant (A -> T), what is the allele frequency? (Dataset have 1000 people)",
            "options": [
                "0.01",
                "0.02",
                "0.05",
                "0.005"
            ],
            "ans": 3,
            "exp": "이형접합자(Heterozygous) 10명은 각각 1개의 변이 대립유전자를 가집니다. 총 1000명의 사람이 있으므로 전체 대립유전자 수는 2000개입니다. 따라서 대립유전자 빈도(Allele Frequency)는 10 / 2000 = 0.005가 됩니다."
        },
        {
            "q": "Since MAF is most important, all study has cutoffs depending on MAF.",
            "options": [
                "O",
                "X",
                "오답1",
                "오답2"
            ],
            "ans": 1,
            "exp": "MAF(Minor Allele Frequency)가 중요한 지표이긴 하지만, 연구의 목적에 따라 Rare variant를 연구하기 위해 MAF가 아닌 다른 기준을 사용할 수도 있으므로 무조건 MAF에만 의존하는 것은 아닙니다."
        },
        {
            "q": "What is INCORRECT?",
            "options": [
                "Commom variants are usually harmless",
                "Rare variants are rare because of the natural selection.",
                "The percentage of the rare variants are <1%",
                "Private variants doesn't have connection with natural selection."
            ],
            "ans": 2,
            "exp": "희귀 변이(Rare variants)는 일반적으로 인구 집단에서 빈도가 1% 미만인 변이로 정의됩니다. 따라서 해당 보기는 '맞는' 설명이며 틀린 것이 아닙니다."
        },
        {
            "q": "Since selection is only affective when s>1/Ne, small fitness change doesn't affect much in large poplulation.",
            "options": [
                "O",
                "X",
                "오답 1",
                "오답 2"
            ],
            "ans": 1,
            "exp": "선택 압력(Selection)은 s > 1/(2Ne) 일 때 효과적입니다. 인구 크기(Ne)가 매우 큰 집단에서는 아주 미세한 적합도(Fitness) 변화라도 진화적으로 큰 영향을 미칠 수 있습니다."
        },
        {
            "q": "In general framework of allele frequency, what is considered as the lowest percentage of frequency?",
            "options": [
                "Rare",
                "Ultra-rare",
                "Mythic",
                "Private"
            ],
            "ans": 3,
            "exp": "대립유전자 빈도의 분류 프레임워크에서 특정 가계나 극소수의 고립된 인구 집단에서만 관찰되는 가장 낮은 빈도의 변이를 'Private' variant라고 부릅니다."
        }
    ],
    "Chapter 21": [
        {
            "q": "Which of the following best explains why population structure does NOT reflect biological 'races'?",
            "options": [
                "Allele frequencies are fixed and do not vary across populations",
                "Genetic variation between populations forms continuous gradients, not discrete boundaries",
                "Race categories are derived directly from PCA results",
                "FST values between populations are always zero"
            ],
            "ans": 1,
            "exp": "인류의 유전적 다양성은 지리적 거리에 따라 연속적인 기울기(Cline)를 형성합니다. 생물학적으로 명확히 구분되는 '인종'의 경계는 존재하지 않으며 서로 교차 혼합되어 있습니다."
        },
        {
            "q": "A population descends from a small number of founders and later experienced a severe famine that killed one-third of its members. Which combination of events best explains the high prevalence of certain recessive diseases in this population?",
            "options": [
                "Founder effect followed by a population bottleneck",
                "Admixture followed by strong purifying selection",
                "High mutation rate followed by rapid population expansion",
                "Local adaptation followed by geographic isolation"
            ],
            "ans": 0,
            "exp": "초기 소수의 인구 집단이 이주하여 정착하는 창시자 효과(Founder effect) 이후, 기근 등으로 인해 인구 병목 현상(Bottleneck)을 겪으면 특정 열성 질환 유전자의 빈도가 우연히 급증할 수 있습니다."
        },
        {
            "q": "In a GWAS study, cases have more East Asian ancestry than controls. Without correction, what is the most likely outcome?",
            "options": [
                "Rare variants will be systematically excluded from analysis",
                "Statistical power will increase due to greater genetic diversity",
                "Allele frequency calculations in the INFO field will fail",
                "Variants common in East Asian populations will appear falsely associated with the disease"
            ],
            "ans": 3,
            "exp": "집단 계층화(Population stratification)가 보정되지 않으면, 단순히 동아시아인에게 흔한 유전자 변이가 실제 질병과 무관함에도 질병의 원인인 것처럼 통계적 오류(가짜 연관성)를 일으킵니다."
        },
        {
            "q": "In the gnomAD UMAP, the African/African-American cluster shows the greatest internal spread compared to other clusters. What is the most likely explanation?",
            "options": [
                "Higher de novo mutation rates in African populations",
                "Recent large-scale admixture with other continental groups",
                "Longest evolutionary history as the ancestral human population",
                "Stronger positive selection acting on African-specific alleles"
            ],
            "ans": 2,
            "exp": "현생 인류는 아프리카에서 기원하여 가장 오랜 진화적 역사를 가졌기 때문에, 아프리카인 집단 내의 유전적 다양성과 내부 변동성(Spread)이 다른 어떤 대륙 집단보다 큽니다."
        },
        {
            "q": "The lactose tolerance variant (rs4988235) reaches 70–90% frequency in Northern Europeans but remains below 10% in East Asian populations. Which evolutionary mechanism best explains this difference?",
            "options": [
                "Genetic drift in small, isolated European founder populations",
                "Positive selection driven by dairy farming practices in European populations",
                "A bottleneck event unique to East Asian populations",
                "Founder effect during the initial out-of-Africa migration"
            ],
            "ans": 1,
            "exp": "유럽 지역 등 낙농업을 오랫동안 해온 집단에서는 성인이 되어서도 우유를 소화할 수 있는 락타아제 지속성(Lactase persistence) 변이가 강력한 '양성 선택(Positive selection)'을 받아 빈도가 급증했습니다."
        },
        {
            "q": "FST between two human continental populations is measured at 0.10. What does this tell us?",
            "options": [
                "The two populations share no common alleles",
                "90% of genetic variation exists between the two populations",
                "10% of variation is between populations; 90% exists within them",
                "Each individual differs from the other population at 10% of all SNPs"
            ],
            "ans": 2,
            "exp": "FST(집단 간 유전적 거리 지수)가 0.10이라는 것은, 전체 인간 유전 변이의 10%만이 집단 간의 차이에서 비롯되며, 나머지 90%의 변이는 동일한 집단 내의 개인 간 차이라는 것을 의미합니다."
        },
        {
            "q": "A researcher runs PCA on the same genomic dataset twice using two different software tools. The resulting plots look mirror-flipped along the PC1 axis, but the cluster patterns are identical. Which statement best explains this?",
            "options": [
                "One of the tools made an error in calculating allele frequencies",
                "The two tools used different numbers of SNPs as input",
                "The sign (+/−) of PC axes is arbitrary and carries no biological meaning",
                "PC1 captures different sources of variation depending on the software"
            ],
            "ans": 2,
            "exp": "주성분 분석(PCA)에서 축의 방향(+/-)은 수학적으로 임의로 결정될 뿐 생물학적인 의미가 없습니다. 따라서 그래프가 거울상으로 뒤집혀도 클러스터 간의 상대적 패턴은 동일합니다."
        },
        {
            "q": "A researcher runs UMAP on the same dataset on two separate occasions with different random seeds. The coordinates of each individual differ between the two runs, but the cluster patterns look similar. Which conclusion is most appropriate?",
            "options": [
                "UMAP results are unreliable and should not be used for population analysis",
                "The cluster patterns are meaningful, but the axis values cannot be directly compared across runs",
                "Only the second run is valid since random seeds affect data quality",
                "The differing coordinates indicate the dataset contains batch effects"
            ],
            "ans": 1,
            "exp": "UMAP은 비선형 차원 축소 기법으로, 무작위 초기화에 의해 실행할 때마다 절대적인 좌표(Axis values)는 달라집니다. 하지만 데이터 간의 상대적인 클러스터링 군집 패턴은 유의미하게 유지됩니다."
        }
    ],
    "Chapter 22": [
        {
            "q": "Which of the following processes is directly responsible for breaking the linkage between two genes on the same chromosome, leading to recombinant offspring?",
            "options": [
                "Independent assortment of homologous chromosomes during meiosis II.",
                "Segregation of alleles during gamete formation in meiosis I.",
                "Formation of chiasmata and exchange of DNA segments between non-sister chromatids during meiosis I.",
                "Random alignment of chromosome pairs at the metaphase plate during mitosis."
            ],
            "ans": 2,
            "exp": "감수 분열 1기(Meiosis I) 전기에서 비자매 염색분체 사이에 교차(Chiasmata)가 형성되고 DNA 조각이 물리적으로 교환되면서 두 유전자 사이의 연관이 깨지고 재조합이 발생합니다."
        },
        {
            "q": "In Morgan's 1910 experiment with white-eyed Drosophila, the F2 generation exhibited a unique inheritance pattern that challenged Mendel's 3:1 ratio. What was the specific observation that led to the conclusion of sex-linked inheritance?",
            "options": [
                "All F2 offspring, both male and female, displayed white eyes, indicating a recessive trait.",
                "White eyes appeared exclusively among the F2 males, with approximately half of them being white-eyed, while all F2 females had red eyes.",
                "The F2 generation showed an equal distribution of red and white eyes across both sexes, but with a 1:1 ratio instead of 3:1.",
                "Only F2 females exhibited white eyes, while all F2 males retained the red-eyed phenotype."
            ],
            "ans": 1,
            "exp": "모건의 실험에서 붉은 눈 암컷과 흰 눈 수컷을 교배하여 얻은 F2 세대에서 흰 눈은 오직 수컷에서만 나타났습니다. 이는 해당 유전자가 성별을 결정하는 X 염색체 상에 위치함을 증명합니다."
        },
        {
            "q": "The phenomenon of 'interference' in genetic mapping, as described in the context of double crossing over, implies that:",
            "options": [
                "The occurrence of one crossover event significantly increases the probability of another crossover occurring nearby.",
                "Double crossovers are always more frequent than single crossovers, especially for genes that are far apart on a chromosome.",
                "The occurrence of one crossover event makes a second crossover in the same chromosome region less likely, leading to observed recombination frequencies being lower than predicted by simply adding shorter distances.",
                "Interference only affects genes on different chromosomes, preventing them from assorting independently."
            ],
            "ans": 2,
            "exp": "한 번의 교차(Crossover)가 발생하면, 입체적인 물리적 제약으로 인해 바로 그 주변 영역에서 두 번째 교차가 발생할 확률이 감소합니다. 이를 교차 간섭(Interference)이라고 합니다."
        },
        {
            "q": "When considering two genes on a chromosome, which of the following scenarios accurately describes the relationship between their physical distance and observed recombination frequency?",
            "options": [
                "If genes are very close together, their recombination frequency will approach 50%, indicating independent assortment.",
                "If genes are on opposite ends of a long chromosome, their recombination frequency will be near 0%, indicating tight linkage.",
                "If genes are at intermediate distances, their recombination frequency will be between 1-40%, allowing for occasional crossovers.",
                "Genes on different chromosomes will always show a recombination frequency of 0% due to their physical separation."
            ],
            "ans": 2,
            "exp": "두 유전자가 염색체 상에서 적당한 중간 거리에 위치할 경우, 교차가 간헐적으로 발생하여 재조합 빈도는 1%에서 40% 사이로 나타납니다."
        },
        {
            "q": "The maximum limit of the recombination frequency between two genes is 50%.",
            "options": [
                "O",
                "X",
                "오답1",
                "오답2"
            ],
            "ans": 0,
            "exp": "두 유전자가 물리적으로 매우 멀리 떨어져 있거나 다른 염색체에 있을 경우, 독립 법칙에 따라 재조합 빈도의 최대치(이론적 한계)는 50%를 넘지 못합니다."
        },
        {
            "q": "The seven traits Mendel studied in pea plants happen to be located on seven different chromosomes.",
            "options": [
                "O",
                "X",
                "오답1",
                "오답2"
            ],
            "ans": 0,
            "exp": "멘델이 연구한 완두콩의 7가지 형질은 우연히도 서로 다른 염색체에 존재하거나 물리적으로 매우 멀리 떨어져 있어서 서로 연관(Linkage)되지 않고 독립적으로 유전되었습니다."
        },
        {
            "q": "Double crossovers between two distant genes tend to overestimate the actual genetic distance when measured by recombination frequency.",
            "options": [
                "O",
                "X",
                "오답1",
                "오답2"
            ],
            "ans": 1,
            "exp": "거리가 먼 두 유전자 사이에서 교차가 두 번(Double crossover) 발생하면 원래의 대립유전자 조합으로 되돌아오게 되므로, 재조합 빈도로만 측정하면 실제 유전적 거리를 오히려 '과소평가(Underestimate)'하게 됩니다."
        },
        {
            "q": "Morgan's white-eye experiment in Drosophila was the first demonstration that a specific gene resides on a specific chromosome.",
            "options": [
                "O",
                "X",
                "오답1",
                "오답2"
            ],
            "ans": 0,
            "exp": "모건의 초파리 흰 눈 돌연변이 실험은 특정 형질(눈 색깔)을 결정하는 유전자가 특정 염색체(X 염색체)에 물리적으로 존재한다는 것을 최초로 증명한 역사적 연구입니다."
        }
    ],
    "Chapter 23": [
        {
            "q": "According to the chapter, what is the main reason siblings look different from each other?",
            "options": [
                "They inherit different chromosomes only from one parent",
                "Their DNA changes randomly throughout their childhood",
                "They get different shuffled mixes of grandparental DNA",
                "Their genes turn on in completely different orders"
            ],
            "ans": 2,
            "exp": "형제자매의 외모가 다른 가장 큰 이유는 부모의 감수분열 과정에서 일어나는 유전자 재조합(교차)과 무작위 염색체 분배로 인해 각기 다른 DNA 조합을 물려받기 때문입니다."
        },
        {
            "q": "How do cross-overs (COs) differ from non-cross-overs (NCOs)?",
            "options": [
                "COs happen only in sperm while NCOs only in eggs",
                "COs occur in mitosis while NCOs occur during meiosis",
                "COs require enzymes while NCOs happen spontaneously",
                "COs swap large segments while NCOs copy small patches"
            ],
            "ans": 3,
            "exp": "교차(COs)는 상동 염색체 간에 DNA의 커다란 영역을 상호 교환하지만, 비교차(NCOs)는 유전자 전환(Gene conversion)을 통해 매우 짧은 구간의 DNA 서열만을 복사합니다."
        },
        {
            "q": "What initiates both cross-overs and non-cross-overs at the molecular level?",
            "options": [
                "A spontaneous mutation in a single strand",
                "A deliberate double-strand break in the DNA",
                "An enzyme that unwinds the entire chromosome",
                "A copy error during normal DNA replication"
            ],
            "ans": 1,
            "exp": "감수분열 시 교차와 비교차 모두 스포11(SPO11) 단백질 복합체가 DNA 이중 나선을 의도적으로 절단(Double-strand break)함으로써 시작됩니다."
        },
        {
            "q": "Which molecular pathway always produces a non-cross-over outcome?",
            "options": [
                "Double Holliday junction(dHJ) resolution",
                "Direct ligation of the broken DNA ends",
                "Synthesis-dependent strand annealing(SDSA)",
                "Random chromosome segregation in meiosis"
            ],
            "ans": 2,
            "exp": "합성 의존적 가닥 결합(SDSA, Synthesis-dependent strand annealing) 경로는 홀리데이 구조를 형성하지 않기 때문에 항상 '비교차(NCO)' 결과를 낳습니다."
        },
        {
            "q": "What pattern does recombination show near centromeres?",
            "options": [
                "Both COs and NCOs are suppressed equally there",
                "COs are suppressed but NCOs still occur readily",
                "COs are common but NCOs are strongly suppressed",
                "Both COs and NCOs occur at much higher rates"
            ],
            "ans": 1,
            "exp": "동원체(Centromere) 주변 영역은 염색질 구조가 억제되어 있어 교차(CO) 발생은 거의 억제되지만, 짧은 구간의 유전자 전환인 비교차(NCO)는 여전히 활발하게 일어납니다."
        },
        {
            "q": "What does a recombination fraction of r = 0.5 indicate about two loci?",
            "options": [
                "The two loci are completely linked together",
                "The two loci recombine in every single meiosis",
                "The two loci assort independently of each other",
                "The two loci must lie on the same chromosome"
            ],
            "ans": 2,
            "exp": "재조합 비율(Recombination fraction, r)이 0.5 (50%)라는 것은 두 유전자 좌위가 연관되어 있지 않고 서로 완전히 독립적으로 유전 분배된다는 것을 의미합니다."
        },
        {
            "q": "Why does linkage occur between variants located close together?",
            "options": [
                "Recombination rarely separates close variants",
                "Nearby genes physically attract one another",
                "Close variants share the same protein product",
                "Repair enzymes hold nearby genes tightly together"
            ],
            "ans": 0,
            "exp": "염색체 상에서 물리적으로 서로 매우 가깝게 위치한 변이들은 그 사이에서 교차가 일어날 확률이 극히 희박하기 때문에 함께 유전되는 연관(Linkage) 현상을 보입니다."
        },
        {
            "q": "What is a haplotype?",
            "options": [
                "A pair of identical chromosomes from both parents",
                "A set of alleles inherited together from one parent",
                "A single mutation passed down through generations",
                "A region of DNA that never undergoes recombination"
            ],
            "ans": 1,
            "exp": "단일 염색체 상에 가깝게 연관되어 있어 교차에 의해 분리되지 않고 부모로부터 자식에게 한 덩어리로 함께 유전되는 대립유전자들의 조합을 일배체형(Haplotype)이라고 합니다."
        }
    ],
    "Chapter 24": [
        {
            "q": "DNA 시퀀싱 과정에서 생산된 100~150개 염기 길이의 단편 서열 조각(Raw reads)을 참조 유전체에 매핑하여 정렬한 결과물로 출력되는 파일 형식은 무엇입니까?",
            "options": [
                "BED 또는 BigWig",
                "BAM 또는 CRAM",
                "VCF 또는 bVCF",
                "FASTA 또는 FASTQ"
            ],
            "ans": 1,
            "exp": "시퀀싱 기기에서 생산된 짧은 염기 서열 조각(Reads)들을 참조 유전체에 정렬(Mapping)하여 저장한 결과 파일은 주로 BAM 또는 이를 더욱 압축한 CRAM 형식입니다."
        },
        {
            "q": "Which core column in a VCF file records the exact, 1-based base-pair coordinate on a chromosome where a specific genetic variant occurs?",
            "options": [
                "QUAL",
                "CHROM",
                "ID",
                "POS"
            ],
            "ans": 3,
            "exp": "VCF 파일의 POS(Position) 열은 해당 유전자 변이가 참조 유전체(Reference genome) 염색체 상의 어느 위치(1-based coordinate)에 존재하는지 정확한 염기쌍 번호를 기록합니다."
        },
        {
            "q": "When a VCF file records a score of 30 in its QUAL (Quality) column, what is the approximate statistical confidence level of that variant call?",
            "options": [
                "0.999",
                "0.99",
                "0.9",
                "0.9999"
            ],
            "ans": 0,
            "exp": "QUAL 점수는 Phred 점수(Q = -10 * log10 P)로 계산됩니다. QUAL이 30이면 오류일 확률이 0.001이므로, 이 변이 호출이 진짜일 확률(Confidence)은 99.9%입니다."
        },
        {
            "q": "Which metadata abbreviation in the VCF INFO field represents the absolute 'Allele Count'—the total number of times the alternate allele (ALT) was observed across all analyzed samples?",
            "options": [
                "AC",
                "AN",
                "AF",
                "DP"
            ],
            "ans": 0,
            "exp": "INFO 필드의 AC(Allele Count)는 분석된 전체 샘플 중에서 특정 대립유전자(ALT)가 관찰된 총 절대 횟수를 나타냅니다."
        },
        {
            "q": "You sequenced 100 diploid human individuals. At a specific variant site, every sample was called with high quality (no missing data), and a total of 10 alternate alleles were found. How will the AN and AF metrics be recorded in the INFO field?",
            "options": [
                "AN=100; AF=0.05",
                "AN=100; AF=0.10",
                "AN=200; AF=0.05",
                "AN=200; AF=0.10"
            ],
            "ans": 2,
            "exp": "이배체(Diploid) 인류 100명이면 총 대립유전자는 200개(AN=200)입니다. 이 중 변이가 10개 발견되었다면 대립유전자 빈도(AF)는 10 / 200 = 0.05 가 됩니다."
        },
        {
            "q": "What is the biological difference between using a slash ('/') versus a pipe ('|') as a separator inside the individual sample Genotype (GT) field?",
            "options": [
                "The slash ('/') is reserved for homozygous variants, whereas the pipe ('|') is exclusively used for heterozygous variants.",
                "The slash ('/') denotes an unphased genotype, while the pipe ('|') indicates a phased genotype.",
                "The slash ('/') denotes a high-quality call, while the pipe ('|') indicates a lower-quality fallback call.",
                "The slash ('/') indicates autosomal variants, while the pipe ('|') signifies sex chromosome variants."
            ],
            "ans": 1,
            "exp": "Genotype(GT) 필드에서 슬래시('/')는 상동 염색체 중 어느 가닥에 있는지 알 수 없는 Unphased 상태를 의미하며, 파이프('|') 문자는 위치가 정확히 파악된 Phased 상태를 의미합니다."
        },
        {
            "q": "An individual sample's genotype entries read '0/1:32:16,16'. What is the exact meaning of the values '16,16' listed under the AD (Allelic Depth) subfield?",
            "options": [
                "Exactly 16 reads originated from the paternal chromosome and 16 came from the maternal chromosome.",
                "Out of 32 reads, 16 are classified as high-quality data and 16 are low-quality data.",
                "There are 16 reads supporting the reference allele (REF) and 16 reads supporting the alternate allele (ALT).\n\n정답입니다!",
                "The variant allele was conserved across 16 ancestral generations and 16 modern lineages."
            ],
            "ans": 2,
            "exp": "AD(Allelic Depth)의 '16,16'은 해당 위치를 덮고 있는 시퀀싱 리드 중 참조 염기(REF)를 지지하는 리드가 16개, 변이 염기(ALT)를 지지하는 리드가 16개임을 의미합니다. (즉, 이형접합자)"
        },
        {
            "q": "What is the standard data pipeline practice called where reads from all samples are analyzed simultaneously to ensure that even homozygous reference sites are explicitly recorded as '0/0', avoiding incorrect population allele frequencies?",
            "options": [
                "Joint Genotyping",
                "Sparse Genotyping",
                "Independent Filtering",
                "Single-sample Calling"
            ],
            "ans": 0,
            "exp": "여러 샘플을 동시에 분석하는 Joint Genotyping 기술을 사용하면, 변이가 없는 정상(Homozygous reference) 상태를 결측치(./.)가 아닌 명시적인 '0/0'으로 정확히 기록할 수 있어 집단 빈도 분석의 정확성을 높입니다."
        },
        {
            "q": "In large-scale biobanks, storing millions of explicit '0/0' genotypes for rare variants consumes massive amounts of storage space. What storage strategy solves this by omitting homozygous reference entries and inferring them during analysis?",
            "options": [
                "Sparse VCF",
                "Non-joint VCF",
                "Binary VCF",
                "Dense VCF"
            ],
            "ans": 0,
            "exp": "대규모 바이오뱅크에서는 수백만 개의 0/0(정상) 유전자형을 일일이 저장하면 용량이 기하급수적으로 커집니다. Sparse VCF (또는 gVCF)는 이러한 정상 구간을 블록으로 묶어 파일 크기를 혁신적으로 줄입니다."
        },
        {
            "q": "The Global Alliance for Genomics and Health (GA4GH) actively evaluates alternative technologies to address VCF scaling limits. Which format utilizes reference block compression to guarantee that file sizes scale linearly with the total sample count?",
            "options": [
                "SAV",
                "CRAM",
                "sVCR",
                "spVCF"
            ],
            "ans": 2,
            "exp": "GA4GH에서 제안한 sVCR 포맷은 참조 블록 압축 기술을 활용하여, 분석 샘플 수가 아무리 증가하더라도 VCF 파일 크기가 기하급수적이 아닌 선형적(Linear)으로 스케일링되도록 보장합니다."
        }
    ],
    "Chapter 25": [
        {
            "q": "What is the primary distinction between GWAS and burden tests in forward genetics?",
            "options": [
                "GWAS requires family-based pedigree data to detect allele transmission patterns across multiple generations.",
                "GWAS tests common variants with small effect sizes; burden tests aggregate rare variants within genes to detect large effects.",
                "Burden tests examine non-coding regulatory sequences exclusively, while GWAS focuses on protein-coding exons.",
                "GWAS is used only for binary disease traits, whereas burden tests apply to quantitative phenotypes like height or BMI."
            ],
            "ans": 1,
            "exp": "GWAS는 인구 내에 흔하게 존재하는(Common) 효과가 작은 변이들을 통계적으로 찾는 반면, Burden test는 특정 유전자 내의 매우 희귀한(Rare) 고영향 변이들을 묶어서 집단적인 효과를 분석합니다."
        },
        {
            "q": "A GWAS of type 2 diabetes reaches genome-wide significance (p < 5×10⁻⁸) at 600 loci. Which conclusion is best supported by this result alone?",
            "options": [
                "Each locus contains a protein-coding mutation that fully explains its contribution to disease through an established molecular mechanism.",
                "The variants prove causality because they surpass the genome-wide significance threshold.",
                "These loci statistically associate with disease risk, but causal genes and mechanisms require further investigation.",
                "The 600 loci represent a complete and exhaustive catalog of all genetic factors contributing to type 2 diabetes susceptibility in all populations."
            ],
            "ans": 2,
            "exp": "GWAS에서 유의성을 달성했다고 해서 해당 유전자 변이가 질병의 직접적인 '원인(Causal)'이라고 단정할 수는 없습니다. 이는 통계적 연관성일 뿐이며 분자적 메커니즘은 추가 연구가 필요합니다."
        },
        {
            "q": "In an autism exome sequencing study, 30 cases carry a CHD8 loss-of-function mutation vs. only 2 controls. What is the most appropriate next step?",
            "options": [
                "Confirm CHD8 as a proven causal autism gene based solely on this statistically significant odds ratio from the burden test.",
                "Treat CHD8 as a high-confidence candidate and pursue reverse genetics experiments to establish its causal role and mechanism.",
                "Reject the finding because fewer than 50 cases carry the mutation, which is below the threshold for statistical confidence.",
                "Run a follow-up GWAS with common variants near CHD8 before drawing any conclusions about the gene's involvement in autism."
            ],
            "ans": 1,
            "exp": "자폐증 환자에서 CHD8 유전자의 기능상실(LoF) 돌연변이가 대조군보다 압도적으로 높다면, 이를 유력한 원인 유전자로 간주하고 리버스 제네틱스(동물 모델 등)를 통해 인과성을 증명해야 합니다."
        },
        {
            "q": "GWAS uses p < 5×10⁻⁸ while burden tests use p < 2.5×10⁻⁶ as genome-wide significance thresholds. What explains this difference?",
            "options": [
                "GWAS corrects for ~1 million SNP tests; burden tests correct for ~20,000 gene tests — different Bonferroni denominators.",
                "Burden tests are statistically less rigorous because the biological relevance of rare coding variants is considered self-evident without empirical correction for multiple comparisons.",
                "GWAS applies permutation-based thresholds individually calibrated to the linkage disequilibrium structure of each study population's genome-wide variant landscape.",
                "The thresholds are set by journal convention rather than statistical theory and differ across institutions."
            ],
            "ans": 0,
            "exp": "다중 검정(Multiple testing)을 교정하는 본페로니 보정의 모수(Denominator)가 다르기 때문입니다. GWAS는 약 100만 개의 SNP를 검정하지만, Burden test는 약 2만 개의 유전자 단위만 검정합니다."
        },
        {
            "q": "Which statement best describes how forward genetics and reverse genetics complement each other?",
            "options": [
                "They are contradictory frameworks — genes implicated by forward genetics are routinely disproved by reverse genetics.",
                "Forward genetics now depends entirely on reverse genetics tools such as CRISPR to generate the initial candidate gene list.",
                "Reverse genetics has entirely replaced forward genetics since the widespread adoption of pooled genome-wide CRISPR loss-of-function libraries in human cell lines across the research community.",
                "Forward genetics identifies candidate genes from population-level data; reverse genetics establishes causality by experimentally manipulating those genes."
            ],
            "ans": 3,
            "exp": "포워드 제네틱스(Forward genetics)는 인구 통계학적 데이터를 바탕으로 미지의 원인 후보 유전자를 찾아내는 과정이며, 리버스 제네틱스(Reverse genetics)는 그 유전자를 조작하여 생물학적 인과성을 증명하는 과정입니다."
        }
    ],
    "Chapter 26": [
        {
            "q": "What does dCas9 do by only itself?",
            "options": [
                "It recruits the transcriptional machinery, causing overexpression.",
                "It blocks RNA polymerase from transcribing, causing knockdown.",
                "It does nothing useful, and just binds to target sequences.",
                "It knocks down specific mRNA transcripts without touching the genome."
            ],
            "ans": 2,
            "exp": "dCas9은 DNA 절단 효소 기능이 비활성화된 단백질입니다. 아무런 조절 도메인이 부착되지 않은 채 단독으로 쓰이면, 단순히 타겟 DNA에 결합하기만 할 뿐 아무런 기능적 변화를 일으키지 못합니다."
        },
        {
            "q": "If you want to check the gene's role in adults, what genetic approaches should you use?",
            "options": [
                "Ectopic expression",
                "Overexpression",
                "Inducible expression",
                "Knock-out"
            ],
            "ans": 2,
            "exp": "배아 발생 과정에서의 치사율(Embryonic lethality)을 피하고 성체 단계에서만 유전자의 역할을 연구하고 싶다면, 약물 처리를 통해 원하는 시점에 유전자 발현을 조절하는 Inducible expression 시스템을 사용해야 합니다."
        },
        {
            "q": "What is CORRECT about Prime editors?",
            "options": [
                "They can work the same role as base editors.",
                "They cut the DNA, and make small indels.",
                "The indels made by prime editors are locked, and isn't flexible.",
                "오답 아이디어 고갈 :("
            ],
            "ans": 0,
            "exp": "Prime editor는 Cas9 닉카제와 역전사효소를 결합한 시스템으로, 기존의 염기 편집기(Base editor)가 할 수 있는 치환 작업은 물론이고 작은 삽입이나 결실까지 정밀하게 수행할 수 있는 다목적 도구입니다."
        },
        {
            "q": "How can be Pooled CRISPR used?",
            "options": [
                "To identify drug resistance genes.",
                "To identify host factors for viral infection.",
                "To identify developmental regulators.",
                "To identify how genes affect a phenotype."
            ],
            "ans": 3,
            "exp": "수만 개의 서로 다른 가이드 RNA 라이브러리를 한꺼번에 세포 집단에 넣는 Pooled CRISPR 스크리닝은 수많은 유전자들 중 어떤 유전자가 세포의 생존이나 특정 표현형에 직접적인 영향을 미치는지 대규모로 식별할 수 있습니다."
        },
        {
            "q": "Can allelic activation be used in dominant negative disorders?",
            "options": [
                "O",
                "X",
                "오답 1",
                "오답 2"
            ],
            "ans": 1,
            "exp": "우성 음성(Dominant negative) 질환은 돌연변이 단백질이 정상 단백질의 기능까지 방해하는 독성을 가집니다. CRISPRa로 정상 유전자를 증폭시켜도 독성 돌연변이가 남아있으므로 근본적인 해결책이 되기 어렵습니다."
        },
        {
            "q": "What is the main goal of reverse genetics?",
            "options": [
                "Identifying disease phenotypes from random mutations",
                "Manipulating a known gene to study its function",
                "Mapping linkage disequilibrium across populations",
                "Sequencing genomes from large patient cohorts"
            ],
            "ans": 1,
            "exp": "리버스 제네틱스(Reverse Genetics)는 이미 서열을 알고 있는 유전자를 인위적으로 파괴하거나 조작한 뒤, 생물체에서 어떤 표현형(Phenotype) 변화가 일어나는지 관찰하여 유전자의 본 기능을 역추적하는 학문입니다."
        },
        {
            "q": "Knock-out and knock-down differ primarily in that:",
            "options": [
                "Knock-out removes the gene; knock-down lowers it",
                "Knock-out uses RNAi; knock-down uses CRISPR systems",
                "Knock-out targets RNA; knock-down targets the DNA",
                "Knock-out is always reversible; knock-down is not"
            ],
            "ans": 0,
            "exp": "Knock-out은 유전자의 서열 자체를 영구적으로 망가뜨려 기능을 완전히 없애는 것이며, Knock-down은 RNAi나 CRISPRi 등을 이용해 유전자 서열은 건드리지 않고 mRNA나 단백질의 발현량만 임시로 낮추는 것입니다."
        },
        {
            "q": "What is the role of dCas9 in CRISPRa and CRISPRi?",
            "options": [
                "It cuts DNA to create permanent gene knockouts",
                "It edits single bases without strand breaks",
                "It binds DNA but cannot cut it",
                "It targets RNA instead of DNA sequences"
            ],
            "ans": 2,
            "exp": "CRISPRa(활성화)와 CRISPRi(억제)에 사용되는 dCas9은 DNA 절단 기능이 돌연변이로 제거되어, 유전자를 자르지 않으면서 타겟 프로모터 위치에 전사 조절 인자들을 정확하게 배달하는 가이드 역할을 합니다."
        },
        {
            "q": "What does MPRA primarily test?",
            "options": [
                "Protein-protein interaction networks",
                "Activity of regulatory DNA sequences",
                "Sodium channel function in neurons",
                "Single-nucleus transcriptomes in vivo"
            ],
            "ans": 1,
            "exp": "대규모 병렬 리포터 분석(MPRA)은 수천에서 수만 개의 짧은 조절 DNA 서열(인핸서, 프로모터 등)을 바코드와 함께 한 번에 세포에 주입하여, 각각의 서열이 전사를 얼마나 강하게 유도하는지 대량으로 측정하는 기술입니다."
        },
        {
            "q": "For SCN2A haploinsufficiency, how can CRISPRa help rescue function?",
            "options": [
                "By cutting out the mutated allele entirely",
                "By degrading the abnormal mRNA transcripts",
                "By boosting the intact remaining allele",
                "By replacing the missing gene via therapy"
            ],
            "ans": 2,
            "exp": "단일 대립유전자 결핍(Haploinsufficiency) 질환인 경우, 파괴되지 않고 정상적으로 남아있는 나머지 한쪽 대립유전자의 발현량을 CRISPRa를 통해 2배로 증폭시킴으로써 부족한 단백질 양을 보충할 수 있습니다."
        }
    ],
    "Chapter 27": [
        {
            "q": "For the SCN2A haploinsufficiency study, the CRISPRa system was delivered directly into the brain of adult mice to ensure localized and sustained expression.",
            "options": [
                "O",
                "X",
                "오답1",
                "오답2"
            ],
            "ans": 1,
            "exp": "해당 연구(Tamura et al.)에서 SCN2A 반수체 부족증 마우스 치료를 위한 CRISPRa 시스템은 배아기나 성체가 아닌, 청소년기(Adolescent) 마우스의 뇌에 주입되었습니다."
        },
        {
            "q": "Which of the following is NOT listed as an advantage of dosage restoration therapy using CRISPRa for SCN2A haploinsufficiency, as compared to traditional gene therapy approaches?",
            "options": [
                "It has shown efficacy even when treatment is initiated in adolescent stages.",
                "It can be applied to various loss-of-function mutations, provided one normal allele is present.",
                "It is a permanent genetic change, ensuring long-term therapeutic effects without redosing.",
                "It allows the restored gene expression to be modulated by endogenous cellular cues."
            ],
            "ans": 2,
            "exp": "CRISPRa는 유전자 서열 자체를 영구적으로 수정(Permanent genetic change)하는 것이 아니라 발현량을 조절하는 '후성유전학적' 접근법입니다. 따라서 약효 유지를 위해 장기적인 발현이 지속되어야 합니다."
        },
        {
            "q": "When comparing CRISPRa to gene replacement therapy for SCN2A haploinsufficiency, a significant disadvantage of gene replacement therapy is:",
            "options": [
                "The potential loss of endogenous gene regulation and AAV packaging size limitations for large genes like SCN2A.",
                "Its applicability only to single-nucleotide mutations, excluding frameshifts or splice defects.",
                "Its transient effect, requiring repeated administration to maintain therapeutic protein levels.",
                "Its inability to cross the blood-brain barrier, limiting its use for neurological disorders."
            ],
            "ans": 0,
            "exp": "전통적인 유전자 대체 치료(Gene replacement)는 도입된 유전자가 체내의 섬세한 자연적 유전자 발현 조절(Endogenous regulation)을 받지 못하며, SCN2A처럼 크기가 큰 유전자는 운반체인 AAV 바이러스에 다 들어가지도 않는 치명적인 단점이 있습니다."
        },
        {
            "q": "The concept of cis-regulatory gene therapy encompasses various approaches. Which of the following is an example of a cis-regulatory therapy aimed at decreasing gene expression?",
            "options": [
                "Using CRISPRa to boost SCN1A expression in Dravet syndrome.",
                "Using CRISPRa to reactivate tumor suppressor genes.",
                "Using CRISPRi to silence toxic repeat expansions in Huntington’s disease.",
                "Using epigenetic editors to correct DNA methylation patterns."
            ],
            "ans": 2,
            "exp": "헌팅턴병과 같이 비정상적으로 팽창된 독성 염기서열 반복 구간이 문제일 경우, CRISPRi를 이용해 해당 유전좌위의 전사를 억제하여 독성 단백질 생성을 차단하는 것이 Cis-regulatory 억제 치료의 대표적인 예입니다."
        },
        {
            "q": "A key disadvantage of using small molecule drugs to treat sodium channelopathies, as highlighted in the text, is:",
            "options": [
                "Their inability to cross the blood-brain barrier, limiting their use for neurological disorders.",
                "Their irreversible nature, preventing dose adjustments or discontinuation once administered.",
                "Their non-specific action on all sodium channels, potentially leading to off-target effects.",
                "Their requirement for viral delivery, posing significant challenges for systemic administration."
            ],
            "ans": 2,
            "exp": "나트륨 채널(Nav)은 뇌, 심장 등 전신에 다양한 아형이 존재하는데, 화학 저분자 약물(Small molecule)은 목표 채널(Nav1.2)과 다른 채널(Nav1.1 등)을 완벽하게 구분하지 못해 심혈관계 등 치명적인 부작용(Off-target effect)을 유발할 수 있습니다."
        },
        {
            "q": "How does the CRISPRa system utilize dCas9 to safely increase the expression of the target gene without permanently altering the host genome sequence?",
            "options": [
                "dCas9 is fused to a transcriptional activator domain like VPR, which targets the gene's promoter to recruit native RNA polymerase machinery.",
                "dCas9 degrades toxic mRNA transcripts produced by the mutant allele before they can be translated.",
                "dCas9 cleaves both strands of DNA at a specific point to force the cell to introduce a corrective insertion.",
                "dCas9 permanently methylation-edits the entire coding region to switch the gene from an autosome to a sex chromosome."
            ],
            "ans": 0,
            "exp": "CRISPRa 시스템은 가위 역할이 제거된 dCas9에 VPR 같은 강력한 전사 활성화 도메인을 융합시킨 형태입니다. 이것이 타겟 유전자의 프로모터에 결합하여 세포의 자연적인 RNA 중합효소 복합체들을 대거 불러모아 전사량을 증폭시킵니다."
        },
        {
            "q": "Compared to traditional gene replacement therapy, what major paradigm shift in genetic medicine does the 2025 Nature study by Tamura et al. demonstrate?",
            "options": [
                "It utilizes RNA interference to selectively degrade mutant mRNA transcripts, entirely eliminating cellular toxic gain-of-function effects.",
                "It introduces cis-regulatory gene therapy, which bypasses the need for an engineered transgene by amplifying the transcriptional output of the patient's remaining normal allele.",
                "It corrects single nucleotide variants directly at the genomic level, converting the mutant allele back into a pristine wild-type state.",
                "It uses viral vectors to randomly integrate a miniature version of the SCN2A sequence into random genomic loci."
            ],
            "ans": 1,
            "exp": "Tamura et al.의 연구는 외부에서 거대한 치료용 유전자 전체를 강제로 주입하는 기존 방식에서 벗어나, 환자 체내에 이미 존재하는 '정상 대립유전자'의 전사 출력(Volume)만 앰프처럼 증폭시키는 'Cis-regulatory gene therapy'라는 새로운 패러다임을 열었습니다."
        },
        {
            "q": "What unique molecular property distinguishes dCas9 (dead Cas9) from standard Cas9 within the CRISPRa assembly?",
            "options": [
                "It loses its structural affinity to bind or interact with custom guide RNAs.",
                "It retains its full capability to cleave both strands of target DNA coordinates.",
                "It shifts its binding preference entirely to RNA strands, physically blocking ribosomes from completing translation.",
                "It cannot cut DNA due to mutations in its catalytic domains, but it maintains its precise guide RNA-directed target binding affinity."
            ],
            "ans": 3,
            "exp": "dCas9(Dead Cas9)은 촉매 역할을 하는 RuvC 및 HNH 도메인에 돌연변이를 일으켜 이중가닥 DNA를 자르는 절단 기능은 완벽히 제거하면서도, 가이드 RNA를 통해 표적 서열에 정밀하게 찾아가 결합하는 능력은 그대로 유지시킨 분자입니다."
        },
        {
            "q": "When CRISPRa therapy was administered to adolescent Scn2a haploinsufficient mice (P30–P60), what specific electrophysiological changes were recorded in their cortical neurons?",
            "options": [
                "Total sodium current amplitudes permanently collapsed to 50% of wild-type metrics, entirely arresting action potential propagation.",
                "Excessive sodium influx triggered cellular hyperexcitability, inducing severe paradoxical seizures across cortical circuits.",
                "The impaired sodium current amplitude recovered to approximately 85% of normal, restoring action potential firing frequencies to wild-type baselines.",
                "Voltage-gated potassium channels were selectively upregulated to counter the loss of inward positive charges."
            ],
            "ans": 2,
            "exp": "청소년기 Scn2a 돌연변이 쥐에게 CRISPRa를 투여한 결과, 부족했던 나트륨 전류의 진폭이 정상 쥐의 약 85% 수준까지 회복되었고, 결과적으로 신경 세포의 활동전위(Action potential) 발화 빈도가 정상적인 기저 수준으로 안정화되었습니다."
        },
        {
            "q": "What was the physiological driver behind the dramatic survival curve divergence observed between untreated and CRISPRa-treated Scn2a mutant mice during the 4-aminopyridine (4-AP) seizure challenge?",
            "options": [
                "Both cohorts demonstrated equal seizure patterns, meaning the survival tracking differences were strictly limited to baseline social behaviors.",
                "Untreated mice suffered fatal seizures due to a disrupted excitatory-inhibitory balance, while treated mice were protected because restored sodium currents stabilized the neural network.",
                "Treated mice experienced localized hepatic enzyme mutations that allowed them to rapidly clear and excrete the 4-AP compound through the liver.",
                "The treated cohort's sodium channels were completely blocked by dCas9, preventing any electrical signals from traveling."
            ],
            "ans": 1,
            "exp": "치료받지 않은 쥐는 뇌 신경망의 흥분-억제 균형이 무너져 발작 유발 약물(4-AP) 투여 시 치명적인 발작을 일으켰으나, CRISPRa 치료를 받은 쥐는 나트륨 전류가 회복되어 신경망의 흥분성이 안정화됨으로써 발작으로부터 생존할 수 있었습니다."
        }
    ],
    "Chapter 28": [
        {
            "q": "A muscle-specific enhancer requires simultaneous binding of MYOD, MEF2, and SRF to activate its target gene. The same enhancer is completely silent in liver cells, even though the DNA sequence is identical. What best explains this?",
            "options": [
                "The enhancer DNA is physically deleted in liver cells during differentiation.",
                "Liver cells lack the specific combination of transcription factors required to activate the enhancer.",
                "The enhancer is methylated at H3K27ac in liver cells, permanently blocking transcription factor access.",
                "RNA polymerase II cannot recognize enhancers located more than 10 kb from the transcription start site."
            ],
            "ans": 2,
            "exp": "인핸서(Enhancer)의 DNA 서열이 완벽하게 동일하더라도, 특정 조직(예: 간)에서는 발현을 막기 위해 DNA 메틸화나 억제성 히스톤 표지가 부착되어 전사 인자의 물리적 접근을 원천적으로 차단하기 때문입니다."
        },
        {
            "q": "A GWAS identifies a type 2 diabetes risk variant located 400 kb upstream of the nearest gene, within a region marked by H3K4me1 and H3K27ac in pancreatic islet cells but not in brain or liver. What is the most likely functional interpretation?",
            "options": [
                "The variant disrupts an active islet-specific enhancer, reducing expression of a nearby gene specifically in the disease-relevant tissue.",
                "The variant alters the TATA box sequence, reducing RNA polymerase II recruitment at the gene's promoter.",
                "The variant creates a new CpG island that silences all genes within the same topological domain.",
                "The variant affects cohesin loading genome-wide, disrupting chromatin loop formation across multiple chromosomes."
            ],
            "ans": 0,
            "exp": "GWAS에서 발견된 당뇨병 위험 변이가 췌장 세포에서만 활성화되는 인핸서 표지(H3K4me1+H3K27ac) 영역과 겹친다면, 이 변이가 췌장 특이적 인핸서 기능을 파괴하여 인슐린 관련 유전자 발현을 떨어뜨리는 기능적 원인일 가능성이 매우 높습니다."
        },
        {
            "q": "In the IGF2/H19 locus, both genes share the same distal enhancer. On the paternal chromosome IGF2 is expressed and H19 is silent, while on the maternal chromosome the opposite is true. What mechanistically explains this allele-specific difference?",
            "options": [
                "The paternal allele carries a gain-of-function mutation in the IGF2 promoter that overrides normal enhancer targeting.",
                "H19 is transcribed only from the maternal allele because its promoter sequence differs between parents due to de novo mutation.",
                "Differential DNA methylation of the DMR controls CTCF binding, which determines whether the enhancer loops to IGF2 or H19.",
                "The enhancer itself is duplicated on the paternal chromosome, providing twice the transcriptional activation signal for IGF2."
            ],
            "ans": 2,
            "exp": "부계와 모계 염색체에서 메틸화 민감성 조절 부위(DMR)의 DNA 메틸화 여부가 다릅니다. 이 메틸화 차이가 절연체 단백질인 CTCF의 결합을 좌우하며, 결과적으로 인핸서가 IGF2를 켤 것인지 H19를 켤 것인지를 결정(Genomic Imprinting)합니다."
        },
        {
            "q": "A chromosomal deletion removes the CTCF binding site at the boundary between two TADs. TAD A contains a strong super-enhancer; TAD B contains the MYC oncogene. What is the most likely consequence?",
            "options": [
                "The super-enhancer in TAD A is permanently silenced because it loses its cohesin anchor point.",
                "MYC expression decreases because cohesin can no longer maintain the loop structure within TAD B.",
                "The TAD boundary is disrupted, allowing the super-enhancer to aberrantly contact and drive MYC overexpression.",
                "Both TADs merge into a single domain with uniformly reduced transcriptional activity across all genes in the region."
            ],
            "ans": 2,
            "exp": "위상동형 연관 도메인(TAD)은 경계의 CTCF 단백질에 의해 내부 유전자들이 외부 인핸서의 영향을 받지 않도록 고립됩니다. 이 경계가 파괴되면 이웃 TAD에 있던 강력한 슈퍼 인핸서가 종양 유전자 MYC과 부적절하게 접촉하여 암을 유발(Enhancer hijacking)할 수 있습니다."
        },
        {
            "q": "A researcher profiles chromatin in two cell types and finds a genomic region with H3K4me1 but no H3K27ac in cell type A, and both H3K4me1 and H3K27ac in cell type B. Gene X, located 300 kb away, is expressed only in cell type B. What is the most accurate interpretation?",
            "options": [
                "The region is an active promoter in both cell types, but only cell type B has sufficient RNA polymerase II to initiate transcription.",
                "H3K4me1 marks constitutive heterochromatin; its presence in cell type A explains why gene X is permanently silenced.",
                "The region is an active enhancer in cell type A and a poised enhancer in cell type B, suggesting gene X is being actively repressed in cell type B.",
                "The region is a poised enhancer in cell type A and an active enhancer in cell type B, consistent with cell-type-specific activation of gene X."
            ],
            "ans": 3,
            "exp": "H3K4me1 표지는 인핸서의 존재를 의미하지만, H3K27ac 표지가 함께 있어야만 현재 '활성화(Active)'되어 유전자를 켜고 있다는 뜻입니다. 따라서 세포 A에서는 대기 상태(Poised)이며, 세포 B에서는 유전자 X를 활발히 작동시키는 활성 인핸서로 작용합니다."
        }
    ],
    "Chapter 29": [
        {
            "q": "Which normalization method for RNA-seq data is preferred for cross-sample comparisons because it rescales values so that all values in a sample sum to 1 million?",
            "options": [
                "CPM (Counts Per Million)",
                "FPKM (Fragments Per Kilobase per Million)",
                "TPM (Transcripts Per Million)",
                "DESeq2 normalization"
            ],
            "ans": 2,
            "exp": "TPM(Transcripts Per Million)은 유전자의 길이와 시퀀싱 깊이(Depth)를 모두 보정하여, 하나의 샘플 내 모든 발현값의 총합이 항상 100만(1 million)이 되도록 정규화하는 방식입니다. 이를 통해 샘플 간의 직접적인 발현량 비교가 가능해집니다."
        },
        {
            "q": "The Tn5 transposase used in ATAC-seq can cut DNA in both open and closed chromatin regions.",
            "options": [
                "O",
                "X",
                "오답 1",
                "오답 2"
            ],
            "ans": 1,
            "exp": "ATAC-seq에 사용되는 Tn5 전이효소는 뉴클레오솜이 단단히 뭉쳐있는 '닫힌(Closed) 염색질' 영역은 뚫고 들어가지 못하며, 전사 인자들이 접근 가능한 '열린(Open) 염색질' 영역에만 선택적으로 침투하여 DNA를 절단합니다."
        },
        {
            "q": "Most disease-associated genetic variants identified by GWAS are located within protein-coding exons.",
            "options": [
                "O",
                "X",
                "오답 1",
                "오답 2"
            ],
            "ans": 1,
            "exp": "GWAS를 통해 발굴되는 수많은 복합 질환 연관 유전 변이들의 90% 이상은 단백질을 암호화하는 엑손(Exon) 영역이 아니라, 인핸서나 프로모터 같은 비전사(Non-coding) 조절 영역에 존재합니다."
        },
        {
            "q": "In ATAC-seq analysis, what does a fragment size of approximately 200 bp represent?",
            "options": [
                "Transcription factor binding site",
                "Nucleosome-free DNA",
                "Mononucleosome",
                "Dinucleosome"
            ],
            "ans": 2,
            "exp": "ATAC-seq의 크기 분포에서 약 200 bp 길이의 DNA 조각은 하나의 뉴클레오솜(Mononucleosome)을 감싸고 있던 DNA 양쪽 끝을 Tn5 효소가 절단하여 생긴 조각을 의미합니다."
        },
        {
            "q": "In single-cell RNA-seq, each sequencing read can be assigned to a specific cell of origin based on its associated barcode sequence.",
            "options": [
                "O",
                "X",
                "오답 1",
                "오답 2"
            ],
            "ans": 0,
            "exp": "단일 세포 RNA 시퀀싱(scRNA-seq)은 라이브러리 제작 과정에서 각 세포의 mRNA마다 고유한 세포 바코드(Cell barcode)를 부착하기 때문에, 시퀀싱 후 컴퓨터를 이용해 특정 리드가 정확히 어떤 세포에서 유래했는지 역추적할 수 있습니다."
        },
        {
            "q": "What is NOT the nomarlization method that we use when comparing genes with other sample?",
            "options": [
                "CPM",
                "RPKM",
                "FPKM",
                "TPM"
            ],
            "ans": 0,
            "exp": "CPM(Counts Per Million)은 시퀀싱 깊이만 보정할 뿐 유전자의 길이 차이를 보정하지 못합니다. 따라서 서로 길이가 다른 여러 유전자 간의 발현량을 상호 비교할 때는 CPM 대신 TPM이나 FPKM 등을 사용해야 합니다."
        },
        {
            "q": "What is the limitation of bulk RNA-seq?",
            "options": [
                "It can't be used for comparing tissues",
                "It hides cellular heterogeneity",
                "It shows too much detailed results of single cell type",
                "It's output is a cell-by-gene matrix"
            ],
            "ans": 1,
            "exp": "벌크(Bulk) RNA-seq은 수만 개 세포들의 발현량을 평균치로 뭉뚱그려 보여줍니다. 따라서 아주 소수의 특정 세포군이 특이적인 질환 유전자를 발현하더라도 전체 평균에 희석되어 세포의 이질성(Heterogeneity)을 파악할 수 없다는 치명적 한계가 있습니다."
        },
        {
            "q": "What is NOT the correct biological meaning of each histone marks?",
            "options": [
                "H3K4me3: Gene is being transcribed",
                "H3K4me1: Marks enhancers",
                "H3K27ac: Enhancer is activated",
                "H3K27me3: Development genes activated"
            ],
            "ans": 3,
            "exp": "H3K27me3은 폴리콤 복합체(PRC)에 의해 침착되는 대표적인 억제성(Repressive) 히스톤 표지입니다. 이 표지는 발생 및 분화 관련 유전자들을 '활성화'하는 것이 아니라, 필요 없을 때 강력하게 '스위치를 끄는(Silencing)' 역할을 합니다."
        },
        {
            "q": "What sequencing method measures chromatin accessibility?",
            "options": [
                "ChIP-seq",
                "ATAC-seq",
                "CUT&RUN",
                "scRNA-seq"
            ],
            "ans": 1,
            "exp": "ATAC-seq(Assay for Transposase-Accessible Chromatin using sequencing)은 과활성화된 Tn5 효소를 이용해 염색질 구조가 풀려 전사 인자가 접근하기 쉬운 '열린 크로마틴(Open Chromatin)' 영역을 유전체 전반에서 매핑하는 시퀀싱 기술입니다."
        },
        {
            "q": "What does it mean if the region has H3K4me1 but no H3K27ac?",
            "options": [
                "The region has a activated enhancer",
                "The region has a enhancer, but it is repressed by Polycomb",
                "The region has a poised enhancer",
                "The region doesn't have enhancer"
            ],
            "ans": 2,
            "exp": "H3K4me1 표지는 해당 위치가 인핸서(Enhancer)임을 나타내지만, H3K27ac가 없다는 것은 이 인핸서가 당장 활성화되어 전사를 돕고 있지는 않음을 뜻합니다. 즉, 언제든 켜질 준비가 되어있는 대기 상태(Poised enhancer)입니다."
        }
    ],
    "Chapter 30": [
        {
            "q": "A genetic variant located 3 Mb upstream of a gene is classified as a cis-QTL as long as it resides on the same chromosome.",
            "options": [
                "O",
                "X",
                "오답1",
                "오답2"
            ],
            "ans": 1,
            "exp": "Cis-QTL은 일반적으로 타겟 유전자로부터 물리적 거리가 ±1 Megabase (Mb) 이내에 위치한 국소적 조절 변이를 뜻합니다. 3 Mb나 멀리 떨어진 변이는 비록 같은 염색체에 있더라도 간접적인 영향을 미치는 Trans-QTL로 분류되는 것이 보통입니다."
        },
        {
            "q": "Which of the following best describes the fundamental relationship between GWAS and QTL mapping?",
            "options": [
                "GWAS directly measures protein abundance, while QTL mapping only identifies genomic regions.",
                "GWAS identifies disease-linked regions, while QTLs reveal which genes those variants regulate.",
                "GWAS requires gene expression data, whereas QTLs only rely on raw DNA sequence variations.",
                "GWAS is used for rare mendelian traits, while QTLs are exclusively used for common diseases."
            ],
            "ans": 1,
            "exp": "GWAS는 '어떤 유전체 영역(Locus)'에 질병을 일으키는 변이가 존재하는지 깃발을 꽂아주지만, QTL 매핑(예: eQTL)은 그 비전사 영역의 변이가 정확히 '어떤 타겟 유전자'의 발현량을 조절해서 질병을 유발하는지 인과관계를 밝혀줍니다."
        },
        {
            "q": "The strong association of the FTO locus with obesity highlights a critical caveat in QTL mapping. Which of the following best explains this phenomenon?",
            "options": [
                "The identified variants physically alter the FTO protein structure to drive metabolic dysfunction.",
                "The FTO variants are merely tagging a distant regulatory element that controls IRX3 expression.",
                "The FTO gene acts as a trans-eQTL hotspot that simultaneously regulates hundreds of lipid genes.",
                "The discovered variants demonstrate that FTO expression levels strictly dictate body mass index."
            ],
            "ans": 1,
            "exp": "비만 관련 FTO 유전자의 인트론에 위치한 GWAS 변이들은 실제로 FTO 유전자 자체의 기능에는 아무 영향을 주지 않았습니다. QTL 분석 결과, 이 변이들은 수백 kb 떨어진 IRX3 및 IRX5 유전자의 발현을 조절하는 먼 거리의 인핸서로 밝혀졌습니다."
        },
        {
            "q": "Why do standard \"additive genetic models\" often fail to accurately detect parent-of-origin effects (POEs) in pQTL mapping studies?",
            "options": [
                "Because these models primarily capture dominant inheritance patterns rather than epigenetic modifications.",
                "Because the monoallelic expression of imprinted loci is often misinterpreted as standard haploinsufficiency.",
                "Because conventional frameworks frequently misattribute these parent-specific signals to linkage disequilibrium.",
                "Because maternal and paternal alleles can exert opposite physiological effects that statistically cancel out."
            ],
            "ans": 3,
            "exp": "모계와 부계의 대립유전자가 임프린팅 등으로 인해 서로 정반대 방향(증가/감소)으로 발현량을 조절할 경우, 단순히 두 유전자의 효과를 더하는 전통적인 '상가적 모델(Additive model)'에서는 효과가 '0'으로 상쇄되어 부모 기원 효과(POE)를 놓치게 됩니다."
        },
        {
            "q": "Based on the findings of modern QTL mapping, which of the following statements about general genetic trends is TRUE?",
            "options": [
                "Most causal pQTLs are found in coding regions, directly altering protein structure.",
                "Most eQTLs match with corresponding pQTLs as RNA dictates protein concentrations.",
                "Most QTL effects are context-dependent, working only within specific tissues.",
                "Most individual QTLs show massive effects, explaining over half of trait variance."
            ],
            "ans": 2,
            "exp": "QTL 조절 효과는 대부분 조직 특이적(Tissue-specific)입니다. 뇌 세포에서 특정 유전자의 발현을 강력하게 변화시키는 조절 변이가 간이나 근육 세포에서는 아무런 생물학적 효과를 내지 못하는 경우가 대다수입니다."
        },
        {
            "q": "The discordance observed between eQTLs and pQTLs is primarily driven by errors during the transcription stage, meaning that mRNA half-life and translation efficiency are entirely unrelated to pQTL-specific signals.",
            "options": [
                "True",
                "False",
                "🐵",
                "🐈"
            ],
            "ans": 1,
            "exp": "eQTL(mRNA 수준)과 pQTL(단백질 수준) 사이의 불일치는 분석 오류가 아니라, mRNA의 안정성, 번역 효율(Translation efficiency), 단백질 분해 속도 등 '전사 후 조절(Post-transcriptional regulation)' 메커니즘이 반영된 의미 있는 생물학적 현상입니다."
        },
        {
            "q": "Cis-QTLs typically map to local regulatory sequence variations located within ±1 Megabase (Mb) of their target gene and generally exhibit a larger statistical effect size and higher detection power compared to distantly acting trans-QTLs.",
            "options": [
                "True",
                "False",
                "🦧",
                "🥒"
            ],
            "ans": 0,
            "exp": "Cis-QTL은 타겟 유전자의 프로모터나 인핸서에 물리적으로 가까이 위치하여 직접적으로 전사를 조절하므로, 복잡한 전사 인자 네트워크를 거치는 Trans-QTL에 비해 통계적 효과 크기(Effect size)가 훨씬 크고 발견하기도 쉽습니다."
        },
        {
            "q": "When encoding genotypes using an additive model for QTL analysis, which of the following correctly describes the biological meaning of the value '1' and the regression coefficient $\\beta_1$ in the linear regression framework?",
            "options": [
                "It represents a homozygous alternate genotype, and $\\beta_1$ is a discrete variable determining the presence of causality derived from Mendelian randomization.",
                "It represents a homozygous reference genotype, and $\\beta_1$ is the residual value after applying False Discovery Rate (FDR) correction to eliminate population-specific variants.",
                "It represents a heterozygous genotype, and $\\beta_1$ denotes the change in phenotype per copy of the alternate allele (effect size).",
                "It represents a heterozygous genotype, and $\\beta_1$ is a statistically standardized metric representing the correlation between the true expression value and the residual error."
            ],
            "ans": 2,
            "exp": "선형 회귀 모델에서 유전자형을 0, 1, 2 (Additive model)로 부호화할 때, 숫자 '1'은 한 쌍의 대립유전자 중 하나만 변이인 이형접합자(Heterozygous)를 의미합니다. 회귀 계수(Beta)는 변이 대립유전자가 하나 추가될 때마다 변하는 표현형의 크기를 나타냅니다."
        },
        {
            "q": "Which of the following statements is most accurate regarding parent-of-origin effects (POEs) identified in large-scale biobank pQTL studies?",
            "options": [
                "Because maternal and paternal alleles always reinforce the phenotype in the same direction, they serve as a core diagnostic biomarker for detecting population-specific variants in multi-ancestry brain pQTL studies.",
                "Parent-of-origin effects permanently alter the chromatin state of enhancers, thereby executing a molecular mechanism that blocks childhood cis-QTL signals from transferring or expanding into adult trans-QTL hotspots.",
                "The presence of POEs exhibiting antagonistic effects causes standard additive models to underestimate the true phenotypic variance explained by genetics.",
                "According to POE studies at the $H19$-$IGF2$ locus, the activation of the maternal allele forces the colocalization of the paternal allele, thereby neutralizing metabolic disease heritability."
            ],
            "ans": 2,
            "exp": "부모 기원 효과(POE)를 고려하지 않은 전통적인 상가적 모델(Additive model)을 사용하면, 모계와 부계의 엇갈린 효과가 통계적으로 서로 상쇄(Antagonistic)되어버리므로 전체 유전학이 설명할 수 있는 질병의 유전력(Heritability)을 실제보다 과소평가하게 됩니다."
        },
        {
            "q": "When integrating eQTL/pQTL datasets with genome-wide association studies (GWAS) to pinpoint the true causal genes underlying a disease locus, which of the following considerations is correct?",
            "options": [
                "As demonstrated by the $FTO$ obesity locus, variants located within a specific gene body exclusively regulate the cis-expression of that exact gene, providing a definitive rationale to bypass trans-QTL network analyses.",
                "In multi-ancestry genomic analyses, population-specific pQTL signals physically lower the FDR correction threshold during the colocalization stage, thereby completely eliminating false positives",
                "Even if a variant satisfies colocalization by sharing both GWAS and QTL signals, utilizing data from an irrelevant control tissue without considering tissue specificity can lead to identifying an incorrect therapeutic target.",
                "Due to Linkage Disequilibrium (LD), variants that merely correlate strongly with the disease variant are always established as the true functional causal variant, even when controlling for covariates via Mendelian randomization."
            ],
            "ans": 2,
            "exp": "조절 변이의 효과는 조직마다 완전히 다르기 때문에, 뇌 질환의 GWAS 결과를 엉뚱한 조직(예: 간)의 QTL 데이터와 결합하면 완전히 잘못된 유전자를 타겟으로 지정하여 신약 개발 등에서 치명적인 실패를 겪을 수 있습니다."
        }
    ]
};
