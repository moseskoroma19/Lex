import type { LawDetail } from "../legal-guide";

/**
 * Detail for Ghana law pages, keyed by entrySlug(entry).
 *
 * Every value here was read from the source it names on `checkedOn`. Do not
 * add contents, PDFs or dates from memory: open the source, copy what it
 * prints, and record where it came from.
 *
 * GhaLII (ghalii.org) is the main publisher, but its content is licensed
 * CC BY-NC 4.0 and its terms of use (8 October 2025) forbid scraping and bulk
 * downloading, and ask for bulk access by email. So LEX links to GhaLII pages
 * and does not copy or re-host GhaLII PDFs. PDFs below are official copies
 * published on Government of Ghana (.gov.gh) websites, shown from their
 * original address.
 */
export const GHANA_DETAILS: Record<string, LawDetail> = {
  "constitution-of-the-republic-of-ghana-1992": {
    checkedOn: "2026-11-29",
    pdf: {
      publisher: "Ghana Audit Service (audit.gov.gh)",
      url: "https://audit.gov.gh/files/publications/The_1992_Constitution_of_the_Republic_of_Ghana635603143.pdf",
      edition:
        "The 1992 text as published by the Ghana Audit Service. It could not be confirmed that this copy shows the 1996 amendments (Act 527), so check amended articles against GhaLII.",
    },
    contentsSource: {
      publisher: "Ghana Audit Service (audit.gov.gh), Arrangement of Articles",
      url: "https://audit.gov.gh/files/publications/The_1992_Constitution_of_the_Republic_of_Ghana635603143.pdf",
    },
    contents: [
      "Chapter One: The Constitution",
      "Chapter Two: Territories of Ghana",
      "Chapter Three: Citizenship",
      "Chapter Four: The Laws of Ghana",
      "Chapter Five: Fundamental Human Rights and Freedoms",
      "Chapter Six: The Directive Principles of State Policy",
      "Chapter Seven: Representation of the People",
      "Chapter Eight: The Executive",
      "Chapter Nine: The Council of State",
      "Chapter Ten: The Legislature",
      "Chapter Eleven: The Judiciary",
      "Chapter Twelve: Freedom and Independence of the Media",
      "Chapter Thirteen: Finance",
      "Chapter Fourteen: The Public Services",
      "Chapter Fifteen: The Police Service",
      "Chapter Sixteen: The Prisons Service",
      "Chapter Seventeen: The Armed Forces of Ghana",
      "Chapter Eighteen: Commission on Human Rights and Administrative Justice",
      "Chapter Nineteen: National Commission for Civic Education",
      "Chapter Twenty: Decentralization and Local Government",
      "Chapter Twenty-One: Lands and Natural Resources",
      "Chapter Twenty-Two: Chieftaincy",
      "Chapter Twenty-Three: Commissions of Inquiry",
      "Chapter Twenty-Four: Code of Conduct for Public Officers",
      "Chapter Twenty-Five: Amendment of the Constitution",
      "Chapter Twenty-Six: Miscellaneous",
      "Schedules: First Schedule (Transitional Provisions), Second Schedule (Oaths)",
    ],
  },
};
