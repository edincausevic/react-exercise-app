const data = [
  {
    "id": "1141a2b3423446f7g8h9i04",
    "title": "Section 7 Milestone - Generics",
    "videoID": "56",
    "section": 7,
    "done": false,
    "milestone": true,
    "inProgress": false,
    "questions": [
      {
        "id": "geq3c4d5e6f7g8h9i0j1k2l",
        "title": "Generic Function Usage",
        "question": "function identity<T>(value: T): T {\n  return value;\n}\nconst result = identity<string>('hello');\nWhat is the type of result?",
        "options": [
          { "id": "geo0j1k2l3m4n5o6p7q8r9s", "option": "a", "text": "any", "correct": false, "selected": false },
          { "id": "geo9i0j1k2l3m4n5o6p7q8r", "option": "b", "text": "string", "correct": true, "selected": false },
          { "id": "geo1k2l3m4n5o6p7q8r9s0t", "option": "c", "text": "number", "correct": false, "selected": false }
        ],
        "correctAnswer": "b"
      },
      {
        "id": "mtq1a2b3c4d5e6f7g8h9i0j",
        "title": "Multiple Type Parameters Syntax",
        "question": "Which of the following correctly defines a function with multiple type parameters?",
        "options": [
          { "id": "mto1a2b3c4d5e6f7g8h9i0j", "option": "a", "text": "function merge<T, U>(obj1: T, obj2: U): T & U { return { ...obj1, ...obj2 }; }", "correct": true, "selected": false },
          { "id": "mto2b3c4d5e6f7g8h9i0j1k", "option": "b", "text": "function merge<T>(obj1: T, obj2: T): T { return { ...obj1, ...obj2 }; }", "correct": false, "selected": false },
          { "id": "mto3c4d5e6f7g8h9i0j1k2l", "option": "c", "text": "function merge(obj1: any, obj2: any): any { return { ...obj1, ...obj2 }; }", "correct": false, "selected": false }
        ],
        "correctAnswer": "a"
      },
      {
        "id": "mtq3c4d5e6f7g8h9i0j1k2l",
        "title": "Pair Function Return Type",
        "question": "function pair<T, U>(first: T, second: U): [T, U] {\n  return [first, second];\n}\nconst result = pair('hello', 42);\nWhat type does TypeScript infer for 'result'?",
        "options": [
          { "id": "mto9i0j1k2l3m4n5o6p7q8r", "option": "a", "text": "string[]", "correct": false, "selected": false },
          { "id": "mto0j1k2l3m4n5o6p7q8r9s", "option": "b", "text": "number[]", "correct": false, "selected": false },
          { "id": "mto1k2l3m4n5o6p7q8r9s0t", "option": "c", "text": "[string, number]", "correct": true, "selected": false }
        ],
        "correctAnswer": "c"
      },
      {
        "id": "mtq5e6f7g8h9i0j1k2l3m4n",
        "title": "Merge with Multiple Properties",
        "question": "function merge<T, U>(obj1: T, obj2: U): T & U {\n  return { ...obj1, ...obj2 };\n}\nconst result = merge({ id: 1, name: 'Mike' }, { age: 23, city: 'NYC' });\nWhat properties does result have?",
        "options": [
          { "id": "mto7q8r9s0t1u2v3w4x5y6z", "option": "a", "text": "id, name, age, and city", "correct": true, "selected": false },
          { "id": "mto8r9s0t1u2v3w4x5y6z7a", "option": "b", "text": "Only id and name", "correct": false, "selected": false },
          { "id": "mto9s0t1u2v3w4x5y6z7a8b", "option": "c", "text": "Only age and city", "correct": false, "selected": false }
        ],
        "correctAnswer": "a"
      },
      {
        "id": "gvq7g8h9i0j1k2l3m4n5o6p",
        "title": "Generics - Flexible Types",
        "question": "function wrapInArray<T>(value: T): T[] {\n  return [value];\n}\nconst result1 = wrapInArray('hello');\nconst result2 = wrapInArray(42);\nWhat types do result1 and result2 have?",
        "options": [
          { "id": "gvo5y6z7a8b9c0d1e2f3g4h", "option": "a", "text": "result1 is string[], result2 is number[]", "correct": true, "selected": false },
          { "id": "gvo6z7a8b9c0d1e2f3g4h5i", "option": "b", "text": "result1 is string, result2 is number", "correct": false, "selected": false },
          { "id": "gvo7a8b9c0d1e2f3g4h5i6j", "option": "c", "text": "result1 is any[], result2 is any[]", "correct": false, "selected": false }
        ],
        "correctAnswer": "a"
      },
      {
        "id": "gdq2b3c4d5e6f7g8h9i0j1k",
        "title": "Default Type Usage",
        "question": "function createContainer<T = string>(value: T) {\n  return { value };\n}\nconst container = createContainer('Hello');\nWhat type does TypeScript infer for container.value?",
        "options": [
          { "id": "gdo6f7g8h9i0j1k2l3m4n5o", "option": "a", "text": "unknown", "correct": false, "selected": false },
          { "id": "gdo5e6f7g8h9i0j1k2l3m4n", "option": "b", "text": "string", "correct": true, "selected": false },
          { "id": "gdo7g8h9i0j1k2l3m4n5o6p", "option": "c", "text": "any", "correct": false, "selected": false }
        ],
        "correctAnswer": "b"
      },
      {
        "id": "geq2b3c4d5e6f7g8h9i0j1k",
        "title": "Extends with Primitive Type",
        "question": "function getName<T extends string>(val: T): T {\n  return val;\n}\nconst result = getName('Pablo');\nIs this valid?",
        "options": [
          { "id": "geo6f7g8h9i0j1k2l3m4n5o", "option": "a", "text": "No, because T must be a number", "correct": false, "selected": false },
          { "id": "geo5e6f7g8h9i0j1k2l3m4n", "option": "b", "text": "Yes, because 'Pablo' is a string", "correct": true, "selected": false },
          { "id": "geo7g8h9i0j1k2l3m4n5o6p", "option": "c", "text": "No, because extends only works with objects", "correct": false, "selected": false }
        ],
        "correctAnswer": "b"
      },
      {
        "id": "geq3c4d5e6f7g8h9i0j1k2l",
        "title": "Extends with Object Property",
        "question": "function getName<T extends { name: string }>(obj: T): string {\n  return obj.name;\n}\nconst result = getName({ name: 'Alice', age: 30 });\nIs this valid?",
        "options": [
          { "id": "geo9i0j1k2l3m4n5o6p7q8r", "option": "a", "text": "Yes, because the object has a name property", "correct": true, "selected": false },
          { "id": "geo0j1k2l3m4n5o6p7q8r9s", "option": "b", "text": "No, because age is not allowed", "correct": false, "selected": false },
          { "id": "geo1k2l3m4n5o6p7q8r9s0t", "option": "c", "text": "No, because the return type should be T", "correct": false, "selected": false }
        ],
        "correctAnswer": "a"
      },
      {
        "id": "giq2b3c4d5e6f7g8h9i0j1k",
        "title": "Generic Interface Usage",
        "question": "interface Box<T> {\n  value: T;\n}\nconst box: Box<string> = { value: 'Hello' };\nWhat type does TypeScript infer for box.value?",
        "options": [
          { "id": "gio5e6f7g8h9i0j1k2l3m4n", "option": "a", "text": "string", "correct": true, "selected": false },
          { "id": "gio6f7g8h9i0j1k2l3m4n5o", "option": "b", "text": "any", "correct": false, "selected": false },
          { "id": "gio7g8h9i0j1k2l3m4n5o6p", "option": "c", "text": "unknown", "correct": false, "selected": false }
        ],
        "correctAnswer": "a"
      },
      {
        "id": "afq3c4d5e6f7g8h9i0j1k2l",
        "title": "Using Async Generic Function",
        "question": "interface User {\n  id: number;\n  name: string;\n}\nasync function fetchData<T>(url: string): Promise<T> {\n  const response = await fetch(url);\n  return response.json();\n}\nasync function getUsers() {\n  const users = await fetchData<User>('/api/users');\n  return users;\n}\nWhat is the type of users in getUsers()?",
        "options": [
          { "id": "afo9i0j1k2l3m4n5o6p7q8r", "option": "a", "text": "User", "correct": false, "selected": false },
          { "id": "afo0j1k2l3m4n5o6p7q8r9s", "option": "b", "text": "User[]", "correct": false, "selected": false },
          { "id": "afo1k2l3m4n5o6p7q8r9s0t", "option": "c", "text": "Promise<User>", "correct": true, "selected": false }
        ],
        "correctAnswer": "c"
      },
    ],
    "tasks": [
    ]
  }
]