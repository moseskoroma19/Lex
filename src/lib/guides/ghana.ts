import type { ResearchGuide } from "../legal-guide";

/**
 * Ghana research guide.
 *
 * Checked 2026-11-29. Each title, citation and year was confirmed against
 * GhaLII (ghalii.org) where a `path` is given, and otherwise against Ghanaian
 * official or reputable reporting. Status notes reflect what was publicly
 * reported up to mid-2026; anything marked reform_pending or bill must be
 * re-checked on parliament.gh / ghalii.org before relying on it.
 *
 * Do not add section numbers from memory. If an entry needs a section, add it
 * only after reading the section on the official text.
 */
export const GHANA_GUIDE: ResearchGuide = {
  checkedOn: "2026-11-29",
  publisherBase: "https://ghalii.org",
  entries: [
    // ── Applies to every area ───────────────────────────────────────────
    {
      title: "Constitution of the Republic of Ghana, 1992",
      citation: "as amended by Act 527 of 1996",
      categories: ["all"],
      status: "in_force",
      note: "Supreme law. Article 11 lists the sources of Ghanaian law, including the common law and customary law. Chapter 5 (Fundamental Human Rights and Freedoms) covers liberty, fair trial, property, equality, privacy, and rights of women, children and persons with disability. Inconsistent laws are void.",
      path: "/akn/gh/act/1992/constitution",
    },
    {
      title: "Legal Aid Commission Act, 2018",
      citation: "Act 977",
      categories: ["criminal", "family", "employment", "property", "human_rights", "other"],
      status: "in_force",
      note: "Sets up the Legal Aid Commission and who qualifies for free legal assistance. Point eligible users here.",
      path: "/akn/gh/act/2018/977",
    },

    // ── Criminal law ────────────────────────────────────────────────────
    {
      title: "Criminal Offences Act, 1960",
      citation: "Act 29",
      categories: ["criminal"],
      status: "in_force",
      note: "Main source of criminal offences (offences against the person, property, public order, sexual offences, fraud). Heavily amended: the Criminal Offences (Amendment) Act, 2023 (Act 1101) removed the death penalty for offences under this Act and substituted life imprisonment. High treason under the Constitution is separate. Older online copies may not show amendments.",
    },
    {
      title: "Criminal and Other Offences (Procedure) Act, 1960",
      citation: "Act 30",
      categories: ["criminal"],
      status: "in_force",
      note: "Arrest, police powers, bail, charges and trial procedure. Amended by the Criminal and Other Offences (Procedure) (Amendment) Act, 2022 (Act 1079); check the amendment for bail rules. Article 14 of the Constitution sets the 48-hour rule for bringing an arrested person before a court.",
    },
    {
      title: "Criminal and Other Offences (Procedure) (Amendment) Act, 2022",
      citation: "Act 1079",
      categories: ["criminal"],
      status: "in_force",
      note: "Amends Act 30. Read it alongside Act 30 when the question concerns bail or pre-trial detention.",
      path: "/akn/gh/act/2022/1079",
    },
    {
      title: "Juvenile Justice Act, 2003",
      citation: "Act 653",
      categories: ["criminal", "family"],
      status: "in_force",
      note: "Procedure for suspects and offenders under 18: juvenile courts, arrest and detention safeguards, sentencing limits.",
    },
    {
      title: "Domestic Violence Act, 2007",
      citation: "Act 732",
      categories: ["criminal", "family", "human_rights"],
      status: "in_force",
      note: "Defines domestic violence broadly (physical, sexual, economic, emotional) and provides protection orders. Victims can report to the Domestic Violence and Victim Support Unit (DOVVSU) of the Ghana Police Service.",
      path: "/akn/gh/act/2007/732",
    },
    {
      title: "Human Trafficking Act, 2005",
      citation: "Act 694",
      categories: ["criminal", "human_rights", "immigration"],
      status: "in_force",
      note: "Offence of trafficking, victim protection and rehabilitation. Amended; GhaLII shows a 2009 consolidation.",
      path: "/akn/gh/act/2005/694",
    },
    {
      title: "Cybersecurity Act, 2020",
      citation: "Act 1038",
      categories: ["criminal", "corporate", "consumer"],
      status: "in_force",
      note: "Cyber Security Authority, protection of critical information infrastructure, and online offences including child online protection and non-consensual sharing of intimate images.",
      path: "/akn/gh/act/2020/1038",
    },

    // ── Family law ──────────────────────────────────────────────────────
    {
      title: "Matrimonial Causes Act, 1971",
      citation: "Act 367",
      categories: ["family"],
      status: "in_force",
      note: "Divorce (the sole ground is that the marriage has broken down beyond reconciliation), financial provision, property settlement and custody on divorce. Applies to divorce of all marriage types through the courts. Supreme Court cases such as Obeng v Obeng on property sharing are relevant; retrieve them before citing.",
      path: "/akn/gh/act/1971/367",
    },
    {
      title: "Children's Act, 1998",
      citation: "Act 560",
      categories: ["family", "human_rights"],
      status: "in_force",
      note: "Welfare principle, parental duties, maintenance, custody and access, Family Tribunals, child labour. Amended since enactment; confirm the current text.",
    },
    {
      title: "Intestate Succession Law, 1985",
      citation: "PNDCL 111",
      categories: ["family", "property"],
      status: "reform_pending",
      note: "Distribution of a deceased person's estate when there is no will: shares for the surviving spouse, children, parents and the customary family. An Intestate Succession Bill (2022) to replace it had not been enacted as of mid-2026. Check parliament.gh for its status.",
    },
    {
      title: "Wills Act, 1971",
      citation: "Act 360",
      categories: ["family", "property"],
      status: "in_force",
      note: "Formal requirements for a valid will and the court's power to make reasonable provision for dependants left out of a will.",
    },
    {
      title: "Marriages Act, 1884-1985",
      citation: "CAP 127",
      categories: ["family"],
      status: "in_force",
      note: "Ordinance (monogamous) marriages, Mohammedan marriages and registration of customary marriages. A person in an ordinance marriage cannot contract another marriage during it.",
    },
    {
      title: "Customary Marriage and Divorce (Registration) Law, 1985",
      citation: "PNDCL 112",
      categories: ["family"],
      status: "in_force",
      note: "Registration of customary marriages and divorces. Registration matters for proving the marriage, for example in succession.",
    },

    // ── Employment law ──────────────────────────────────────────────────
    {
      title: "Labour Act, 2003",
      citation: "Act 651",
      categories: ["employment"],
      status: "reform_pending",
      note: "Main employment statute: contracts of employment, termination and unfair termination, notice, annual and maternity leave, hours, minimum wage, redundancy, trade unions and the National Labour Commission (complaints of unfair termination go there). The Government was preparing a new Labour Bill in 2026 to replace it; check whether it has passed.",
      path: "/akn/gh/act/2003/651",
    },
    {
      title: "Labour Regulations, 2007",
      citation: "L.I. 1833",
      categories: ["employment"],
      status: "in_force",
      note: "Regulations under the Labour Act, including employment of persons with disability, foreign nationals and conditions of employment.",
      path: "/akn/gh/act/li/2007/1833",
    },
    {
      title: "National Pensions Act, 2008",
      citation: "Act 766",
      categories: ["employment", "tax"],
      status: "in_force",
      note: "Three-tier pension scheme, employer and employee SSNIT contributions, and lump sums. Amended since 2008.",
    },
    {
      title: "Workmen's Compensation Law, 1987",
      citation: "PNDCL 187",
      categories: ["employment"],
      status: "in_force",
      note: "Compensation for injury or death arising out of and in the course of employment.",
    },
    {
      title: "Persons with Disability Act, 2006",
      citation: "Act 715",
      categories: ["employment", "human_rights"],
      status: "in_force",
      note: "Rights of persons with disability, including in employment, access to public places and education.",
      path: "/akn/gh/act/2006/715",
    },
    {
      title: "Affirmative Action (Gender Equity) Act, 2024",
      citation: "Act 1121",
      categories: ["employment", "human_rights", "corporate"],
      status: "recent",
      note: "Progressive targets for women's participation in public and private sector governance and decision-making. Implementing regulations were still being developed in 2025; check what is in force.",
    },

    // ── Corporate law ───────────────────────────────────────────────────
    {
      title: "Companies Act, 2019",
      citation: "Act 992",
      categories: ["corporate"],
      status: "in_force",
      note: "Incorporation, constitutions, directors' duties, shareholders' rights, annual returns, beneficial ownership disclosure and striking off. Replaced the Companies Act, 1963 (Act 179).",
      path: "/akn/gh/act/2019/992",
    },
    {
      title: "Corporate Insolvency and Restructuring Act, 2020",
      citation: "Act 1015",
      categories: ["corporate", "contract"],
      status: "in_force",
      note: "Administration, winding up and insolvency of companies, and insolvency practitioners.",
      path: "/akn/gh/act/2020/1015",
    },
    {
      title: "Office of the Registrar of Companies Act, 2020",
      citation: "Act 1016",
      categories: ["corporate"],
      status: "in_force",
      note: "Establishes the Office of the Registrar of Companies (orc.gov.gh), which registers companies and business names.",
    },
    {
      title: "Registration of Business Names Act, 1962",
      citation: "Act 151",
      categories: ["corporate"],
      status: "in_force",
      note: "Registration of sole proprietorships and partnerships trading under a business name.",
    },
    {
      title: "Incorporated Private Partnerships Act, 1962",
      citation: "Act 152",
      categories: ["corporate"],
      status: "in_force",
      note: "Formation and registration of incorporated private partnerships.",
    },
    {
      title: "Ghana Investment Promotion Centre Act, 2013",
      citation: "Act 865",
      categories: ["corporate", "immigration"],
      status: "in_force",
      note: "Registration of enterprises with foreign participation, minimum foreign capital requirements, activities reserved for Ghanaians, and immigrant quotas. Amendment proposals have been discussed; confirm the current minimum capital figures.",
    },
    {
      title: "Data Protection Act, 2012",
      citation: "Act 843",
      categories: ["corporate", "consumer", "human_rights"],
      status: "in_force",
      note: "Data protection principles, data subject rights, and registration of data controllers with the Data Protection Commission (dataprotection.org.gh).",
      path: "/akn/gh/act/2012/843",
    },

    // ── Property and tenancy ────────────────────────────────────────────
    {
      title: "Land Act, 2020",
      citation: "Act 1036",
      categories: ["property"],
      status: "in_force",
      note: "Consolidated land law: customary and public land, interests in land, conveyancing, land registration, and limits on interests that non-citizens can hold. It repealed several earlier land statutes, so check its repeal provisions before relying on any pre-2020 land law.",
      path: "/akn/gh/act/2020/1036",
    },
    {
      title: "Rent Act, 1963",
      citation: "Act 220",
      categories: ["property", "contract"],
      status: "reform_pending",
      note: "Residential and commercial tenancies, Rent Control Department and rent magistrates, recovery of possession and limits on rent advances. Rent advances beyond the legal limit are widely demanded in practice; state what the Act says from the retrieved text. In 2026 the Government announced a new consolidated Rent Bill; check whether it has been enacted.",
      path: "/akn/gh/act/1963/220",
    },
    {
      title: "Rent Control Law, 1982",
      citation: "PNDCL 5",
      categories: ["property"],
      status: "in_force",
      note: "Rent control provisions that supplement the Rent Act. Confirm from the text which provisions remain in force.",
      path: "/akn/gh/act/pndcl/1982/5",
    },
    {
      title: "Land Use and Spatial Planning Act, 2016",
      citation: "Act 925",
      categories: ["property"],
      status: "in_force",
      note: "Planning permission, building permits and development control by District Assemblies.",
    },
    {
      title: "Lands Commission Act, 2008",
      citation: "Act 767",
      categories: ["property"],
      status: "in_force",
      note: "Establishes the Lands Commission (lc.gov.gh), which handles land registration and official searches. Advise an official search before buying land.",
    },

    // ── Contract law ────────────────────────────────────────────────────
    {
      title: "Contracts Act, 1960",
      citation: "Act 25",
      categories: ["contract"],
      status: "in_force",
      note: "Ghana's partial codification of contract law: frustration, consideration, third-party rights and contracts required to be in writing. The common law fills the gaps.",
      path: "/akn/gh/act/1960/25",
    },
    {
      title: "Sale of Goods Act, 1962",
      citation: "Act 137",
      categories: ["contract", "consumer"],
      status: "in_force",
      note: "Implied conditions on quality and fitness for purpose, passing of property and risk, and buyers' remedies. The main protection for buyers in the absence of a consumer protection statute.",
      path: "/akn/gh/act/1962/137",
    },
    {
      title: "Hire Purchase Act, 1974",
      citation: "NRCD 292",
      categories: ["contract", "consumer"],
      status: "in_force",
      note: "Hire purchase agreements, required terms and hirer protections against repossession.",
    },
    {
      title: "Borrowers and Lenders Act, 2020",
      citation: "Act 1052",
      categories: ["contract", "corporate", "consumer"],
      status: "in_force",
      note: "Credit agreements, disclosure to borrowers, collateral registration and enforcement of security.",
      path: "/akn/gh/act/2020/1052",
    },
    {
      title: "Electronic Transactions Act, 2008",
      citation: "Act 772",
      categories: ["contract", "consumer"],
      status: "in_force",
      note: "Validity of electronic contracts and signatures, and consumer protections for online transactions.",
    },
    {
      title: "Alternative Dispute Resolution Act, 2010",
      citation: "Act 798",
      categories: ["contract", "corporate", "property", "employment"],
      status: "in_force",
      note: "Arbitration, mediation and customary arbitration, and enforcement of awards.",
      path: "/akn/gh/act/2010/798",
    },
    {
      title: "Limitation Act, 1972",
      citation: "NRCD 54",
      categories: ["contract", "property", "family", "employment", "other"],
      status: "in_force",
      note: "Time limits for bringing civil claims (contract, tort, recovery of land and others). Always check it when a claim is old.",
    },

    // ── Taxation ────────────────────────────────────────────────────────
    {
      title: "Income Tax Act, 2015",
      citation: "Act 896",
      categories: ["tax", "employment", "corporate"],
      status: "in_force",
      note: "Personal and corporate income tax, PAYE, withholding tax and capital gains. Amended almost every year after the budget (e.g. Acts 902, 907, 1007, 1066 and later); rates must come from the current amended text or GRA guidance.",
      path: "/akn/gh/act/2015/896",
    },
    {
      title: "Revenue Administration Act, 2016",
      citation: "Act 915",
      categories: ["tax"],
      status: "in_force",
      note: "Tax registration, returns, assessments, objections and appeals, penalties and GRA enforcement powers. Amended by Act 1029 (2020) and Act 1086 (2022), among others. Objection deadlines are important.",
    },
    {
      title: "Value Added Tax Act, 2025",
      citation: "Act 1151",
      categories: ["tax", "corporate", "consumer"],
      status: "recent",
      note: "New VAT law effective 1 January 2026, replacing the Value Added Tax Act, 2013 (Act 870). Reported changes include a single effective rate, a higher registration threshold and abolition of the COVID-19 Health Recovery Levy. Confirm rates and thresholds from the Act or GRA (gra.gov.gh).",
    },
    {
      title: "Value Added Tax Act, 2013",
      citation: "Act 870",
      categories: ["tax"],
      status: "repealed",
      note: "Replaced by Act 1151 from 1 January 2026. Apply only to periods before that date.",
    },
    {
      title: "Electronic Transfer Levy Act, 2022",
      citation: "Act 1075",
      categories: ["tax", "consumer"],
      status: "repealed",
      note: "The E-Levy on electronic transfers was repealed in 2025 and GRA directed it to stop. Apply only to transactions before the repeal.",
    },
    {
      title: "Customs Act, 2015",
      citation: "Act 891",
      categories: ["tax", "corporate"],
      status: "in_force",
      note: "Import and export duties, customs procedures and penalties. Amended regularly.",
    },
    {
      title: "Exemptions Act, 2022",
      citation: "Act 1083",
      categories: ["tax"],
      status: "in_force",
      note: "Rules for tax exemptions and who may grant them.",
      path: "/akn/gh/act/2022/1083",
    },

    // ── Immigration ─────────────────────────────────────────────────────
    {
      title: "Immigration Act, 2000",
      citation: "Act 573",
      categories: ["immigration"],
      status: "in_force",
      note: "Entry, visas, residence and work permits, immigrant quotas, removal and deportation. Applications go to the Ghana Immigration Service (gis.gov.gh). Amended since 2000.",
      path: "/akn/gh/act/2000/573",
    },
    {
      title: "Immigration Regulations, 2001",
      citation: "L.I. 1691",
      categories: ["immigration"],
      status: "in_force",
      note: "Procedure and requirements for permits under the Immigration Act. Fees are set separately and change often.",
    },
    {
      title: "Ghana Citizenship Act, 2000",
      citation: "Act 591",
      categories: ["immigration", "family"],
      status: "in_force",
      note: "Citizenship by birth, marriage, registration and naturalisation, and dual citizenship. Read with Chapter 3 of the Constitution.",
    },
    {
      title: "Refugee Law, 1992",
      citation: "PNDCL 305D",
      categories: ["immigration", "human_rights"],
      status: "in_force",
      note: "Refugee status and the Ghana Refugee Board.",
    },

    // ── Consumer protection ─────────────────────────────────────────────
    {
      title: "Consumer Protection Bill",
      citation: "not enacted",
      categories: ["consumer"],
      status: "bill",
      note: "Ghana has no general consumer protection statute. A Consumer Protection Bill has been discussed for many years and was still not passed at the end of 2025. Consumer questions rest on the Sale of Goods Act, sector regulators and the law of contract and tort.",
    },
    {
      title: "Payment Systems and Services Act, 2019",
      citation: "Act 987",
      categories: ["consumer", "corporate"],
      status: "in_force",
      note: "Mobile money and electronic payments, licensing by the Bank of Ghana and customer protection rules for payment services.",
    },
    {
      title: "Insurance Act, 2021",
      citation: "Act 1061",
      categories: ["consumer", "corporate"],
      status: "in_force",
      note: "Insurance contracts, policyholder protection and complaints to the National Insurance Commission.",
      path: "/akn/gh/act/2021/1061",
    },
    {
      title: "Public Health Act, 2012",
      citation: "Act 851",
      categories: ["consumer"],
      status: "in_force",
      note: "Includes food, drugs and cosmetics regulation by the Food and Drugs Authority.",
    },
    {
      title: "Public Utilities Regulatory Commission Act, 1997",
      citation: "Act 538",
      categories: ["consumer"],
      status: "in_force",
      note: "Electricity and water tariffs, service standards and consumer complaints to PURC.",
    },
    {
      title: "Electronic Communications Act, 2008",
      citation: "Act 775",
      categories: ["consumer"],
      status: "in_force",
      note: "Telecoms services and consumer complaints to the National Communications Authority.",
    },

    // ── Human rights ────────────────────────────────────────────────────
    {
      title: "Commission on Human Rights and Administrative Justice Act, 1993",
      citation: "Act 456",
      categories: ["human_rights", "employment"],
      status: "in_force",
      note: "CHRAJ investigates human rights violations, administrative injustice and corruption, including complaints against public bodies and private persons. Free to complain.",
      path: "/akn/gh/act/1993/456",
    },
    {
      title: "Right to Information Act, 2019",
      citation: "Act 989",
      categories: ["human_rights"],
      status: "in_force",
      note: "Right to request information held by public institutions, exemptions, response times and review by the Right to Information Commission.",
      path: "/akn/gh/act/2019/989",
    },
    {
      title: "Mental Health Act, 2012",
      citation: "Act 846",
      categories: ["human_rights"],
      status: "in_force",
      note: "Rights of persons with mental disorders, voluntary and involuntary admission, and the Mental Health Authority.",
      path: "/akn/gh/act/2012/846",
    },
    {
      title: "Promotion of Proper Human Sexual Rights and Ghanaian Family Values Bill",
      citation: "bill",
      categories: ["human_rights", "criminal"],
      status: "bill",
      note: "Reintroduced in 2025 and passed by Parliament again in May 2026; presidential assent had not been reported as of mid-2026. Do not present it as law without retrieving evidence of assent and its Act number. The existing Criminal Offences Act provisions still apply.",
    },

    // ── Courts and procedure (general) ──────────────────────────────────
    {
      title: "Courts Act, 1993",
      citation: "Act 459",
      categories: ["other", "criminal", "family", "property", "contract"],
      status: "in_force",
      note: "Structure and jurisdiction of the courts, including District and Circuit Court monetary limits. Limits are changed by amendment, so confirm the current figures.",
    },
    {
      title: "High Court (Civil Procedure) Rules, 2004",
      citation: "C.I. 47",
      categories: ["other", "contract", "property", "corporate"],
      status: "in_force",
      note: "Civil procedure in the High Court, including time limits for responding to a writ. Amended several times.",
    },
    {
      title: "Evidence Act, 1975",
      citation: "NRCD 323",
      categories: ["other", "criminal"],
      status: "in_force",
      note: "Burden of proof, admissibility and witnesses in civil and criminal cases.",
    },
  ],
};
