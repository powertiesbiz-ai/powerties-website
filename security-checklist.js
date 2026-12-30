// GENERATED SNAPSHOT - do not edit by hand.
// Source: powertiesbiz-ai/cyber-defense-lessons security-checklist.json v2026-12-30.1 (2026-12-30).
// Reviewed copy only; the quiz never reads the private lessons repo at runtime. Sync: SYNC.md in cyber-defense-lessons.
window.SECURITY_CHECKLIST = {
  "version": "2026-12-30.1",
  "date": "2026-12-30",
  "source": "powertiesbiz-ai/cyber-defense-lessons defense-checklist.md",
  "note": "Versioned snapshot. Reviewed copy only; never read the private lessons repo at runtime. See SYNC.md in cyber-defense-lessons.",
  "max_score": 14,
  "questions": [
    {
      "key": "sec_keys",
      "section": "Security check",
      "text": "Your passwords and system keys (the codes that unlock your website, email, and tools): where do they live?",
      "options": [
        {
          "v": "2",
          "t": "In a password vault or secure store, and I know who can see each one"
        },
        {
          "v": "1",
          "t": "Mostly in one place, but some are in documents, email, or chat"
        },
        {
          "v": "0",
          "t": "Scattered, shared around, or I honestly do not know"
        }
      ]
    },
    {
      "key": "sec_access",
      "section": "Security check",
      "text": "When someone signs in to your email, bank, or business systems, what happens?",
      "options": [
        {
          "v": "2",
          "t": "Each person has their own login, with a second code or app confirming it is them"
        },
        {
          "v": "1",
          "t": "Own logins, but no second confirmation step"
        },
        {
          "v": "0",
          "t": "We share logins, or old team members may still have access"
        }
      ]
    },
    {
      "key": "sec_patch",
      "section": "Security check",
      "text": "When your website or tools say an update is ready, how fast does it get installed?",
      "options": [
        {
          "v": "2",
          "t": "Automatically, or within days, every time"
        },
        {
          "v": "1",
          "t": "When someone remembers, usually within a month or two"
        },
        {
          "v": "0",
          "t": "Rarely, or nobody owns that job"
        }
      ]
    },
    {
      "key": "sec_backup",
      "section": "Security check",
      "text": "If your main system was wiped out tonight, what happens tomorrow?",
      "options": [
        {
          "v": "2",
          "t": "Backups run on their own and we have tested restoring from them"
        },
        {
          "v": "1",
          "t": "Backups exist, but nobody has ever tested a restore"
        },
        {
          "v": "0",
          "t": "No real backups, or I am not sure"
        }
      ]
    },
    {
      "key": "sec_phish",
      "section": "Security check",
      "text": "A message arrives asking you to change where a payment goes, or urgently buy gift cards. What is the rule?",
      "options": [
        {
          "v": "2",
          "t": "We always confirm through a second channel, like calling a known number, before money moves"
        },
        {
          "v": "1",
          "t": "We would probably spot a fake, but there is no set rule"
        },
        {
          "v": "0",
          "t": "Whoever gets it handles it, no check"
        }
      ]
    },
    {
      "key": "sec_vendor",
      "section": "Security check",
      "text": "The outside companies that touch your systems or customer data (website host, software, contractors): could you list them and cut their access fast?",
      "options": [
        {
          "v": "2",
          "t": "Yes, we keep that list and know how to shut each one off"
        },
        {
          "v": "1",
          "t": "Roughly, but access is not tracked anywhere"
        },
        {
          "v": "0",
          "t": "No, and some may still have access from old jobs"
        }
      ]
    },
    {
      "key": "sec_agent",
      "section": "Security check",
      "text": "If you use AI tools or agents that can send messages, spend money, or delete things, what stops a mistake?",
      "options": [
        {
          "v": "2",
          "t": "A person approves before anything sends, spends, or deletes, and there are set limits"
        },
        {
          "v": "1",
          "t": "We check the output, but the tool can act on its own"
        },
        {
          "v": "0",
          "t": "No approval step, or we have never thought about it"
        }
      ]
    }
  ],
  "fixes": {
    "sec_keys": "Keys: get every password and system key into a vault, list who can see each one, and change any key that has sat in a document, email, or chat.",
    "sec_access": "Access: give every person their own login, turn on the second confirmation step for email and money, and remove anyone who has left.",
    "sec_patch": "Updates: turn on automatic updates where you can, and name one person who installs the rest within days, not months.",
    "sec_backup": "Backups: automatic backups kept separate from your main system, and test restoring once so you know it works before you need it.",
    "sec_phish": "Payment scams: make it a rule that any request to move money or change bank details gets confirmed by calling a known number first. AI makes fake voices and messages cheap now.",
    "sec_vendor": "Vendors: list every outside company with access to your systems or data, and know how to cut each one off the same day if they are breached.",
    "sec_agent": "AI tools: nothing sends, spends, or deletes without a person approving first, and set plain limits, like a daily cap, in numbers."
  },
  "tiers": [
    {
      "min": 11,
      "tier": "guarded",
      "headline": "Guarded",
      "next": "Your basics are in place. Work the short fix list below, keep updates and backups on their rhythm, and re-check when you add a tool, a vendor, or a person."
    },
    {
      "min": 6,
      "tier": "exposed",
      "headline": "Exposed in places",
      "next": "Nothing here needs a big budget. It needs an owner and a week. Work the fix list below in order, top first. If you want it mapped to your exact systems in one hour, that is the $99 session above."
    },
    {
      "min": 0,
      "tier": "wide-open",
      "headline": "Wide open",
      "next": "This is the profile attackers count on: shared logins, keys in documents, untested backups. Do not wait for a quiet month. Book the $99 session above and we will map the fixes in order, or start with the first two items below today."
    }
  ],
  "keep_rhythm": "Keep the rhythm: updates installed fast, backups tested, access reviewed when people or vendors change."
};
