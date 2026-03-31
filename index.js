BEGIN
    length := 0
    words := 0
    vowels := 0

    READ ch   // read first character

    WHILE (ch ≠ '.') DO
        length := length + 1

        // Count vowels
        IF (ch = 'a' OR ch = 'e' OR ch = 'i' OR ch = 'o' OR ch = 'u' OR
            ch = 'A' OR ch = 'E' OR ch = 'I' OR ch = 'O' OR ch = 'U') THEN
            vowels := vowels + 1
        END_IF

        // Count words (based on spaces)
        IF (ch = ' ') THEN
            words := words + 1
        END_IF

        READ ch
    END_WHILE

    // Account for last character (the '.')
    length := length + 1

    // Number of words = spaces + 1
    words := words + 1

    WRITE("Length = ", length)
    WRITE("Words = ", words)
    WRITE("Vowels = ", vowels)
END