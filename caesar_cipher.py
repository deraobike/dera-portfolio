def caesar_cipher(text, shift, mode):
    result = ""

    # If decrypting, reverse the shift
    if mode == "decrypt":
        shift = -shift

    for char in text:
        if char.isalpha():
            # Check if character is uppercase
            if char.isupper():
                start = ord('A')
            else:
                start = ord('a')

            # Convert character to 0–25 range
            position = ord(char) - start

            # Apply shift with wrap-around
            new_position = (position + shift) % 26

            # Convert back to character
            result += chr(start + new_position)
        else:
            # Keep spaces and punctuation unchanged
            result += char

    return result


# ---- User Interaction ----
print("=== Caesar Cipher Program ===")

message = input("Enter your message: ")
shift = int(input("Enter shift value (number): "))
mode = input("Type 'encrypt' or 'decrypt': ").lower()

if mode not in ["encrypt", "decrypt"]:
    print("Invalid mode selected.")
else:
    output = caesar_cipher(message, shift, mode)
    print(f"\nResult: {output}")