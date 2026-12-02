# Canonical knowledge atlas model

Permanent discovery point for comparative religious and philosophical history, libraries, archives, universities, scholars, manuscripts and transmission routes. Record foundation, operation, closure, evidence dates, location, institution type, scholar activity and contribution dates, work composition and surviving witnesses, provenance and confidence. Distinguish textual parallels from demonstrated transmission. Include Jewish, Christian, Islamic, Mandaean, Zoroastrian, Greek, Arabian, Indian and East Asian traditions. Link to chess chronology only where evidence supports it. Initial records are provisional; no invented holdings or affiliations. Institutions are primary timeline anchors across all historical games; scholars and texts are secondary linked records. Contextual contemporaneity is not evidence of transmission or affiliation.

{
  "institution": [
    "id",
    "type",
    "location",
    "operationalPeriods",
    "evidence"
  ],
  "scholar": [
    "id",
    "names",
    "lifeDates",
    "affiliations"
  ],
  "work": [
    "id",
    "authorIds",
    "compositionRange",
    "survivingWitnesses"
  ],
  "relationship": [
    "subjectId",
    "objectId",
    "type",
    "dateRange",
    "evidence"
  ],
  "evidence": [
    "source",
    "locator",
    "basisOfDating",
    "confidence",
    "verificationStatus"
  ],
  "timeline": {
    "primary": "institution establishment, operation, closure and other documented institutional events",
    "secondary": "scholar affiliations, works and contributions",
    "gameAssociation": "period and region overlap; explicit evidence required for direct connection"
  },
  "datePolicy": "Use ranges and distinguish traditional, attested and reconstructed dates; unknown stays null."
}