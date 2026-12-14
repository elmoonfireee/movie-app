import { test, expect, describe } from "vitest";
import { TitleValidation, YearValidation, TypeValidation } from "./validation";


describe("TitleValidation", () => {
    test("should accept a valid title", () => {
        const result = TitleValidation("Batman");
        expect(result).toEqual({ isValid: true, value: "Batman" })
    })

    test("should trim whitespace from title", () => {
        const result = TitleValidation(" Batman ")
        expect(result).toEqual({ isValid: true, value: "Batman" })

    })

    test("should reject a whitespace-only title", () => {
        const result = TitleValidation("   ")
        expect(result).toEqual({ isValid: false, errorMessage: "Title cannot be empty." })
    })

    test("should reject multiple titles", () => {
        const result = TitleValidation(["Batman", "Spiderman"])
        expect(result).toEqual({ isValid: false, errorMessage: "Only one movie title can be provided." })
    })

    test("should reject an empty title", () => {
        const result = TitleValidation("")
        expect(result).toEqual({ isValid: false, errorMessage: "Title cannot be empty." })
    })

    test("should reject a missing title", () => {
        const result = TitleValidation(undefined)
        expect(result).toEqual({ isValid: false, errorMessage: "Title is required." })
    })

})

describe("YearValidation", () => {
    test("should accept valid year", () => {
        const result = YearValidation("2000")
        expect(result).toEqual({ isValid: true, value: "2000" })
    })

    test("should accept a missing year", () => {
        const result = YearValidation(undefined)
        expect(result).toEqual({ isValid: true })
    })

    test("should accept an empty year", () => {
        const result = YearValidation("")
        expect(result).toEqual({ isValid: true })
    })

    test("should reject multiple years", () => {
        const result = YearValidation(["2000", "2001"])
        expect(result).toEqual({ isValid: false, errorMessage: "Year must be a string." })
    })

    test("should reject a year with more than 4 digits", () => {
        const result = YearValidation("20011")
        expect(result).toEqual({ isValid: false, errorMessage: "Year must be a 4-digit number." })
    })

    test("should reject a year with fewer than 4 digits", () => {
        const result = YearValidation("20")
        expect(result).toEqual({ isValid: false, errorMessage: "Year must be a 4-digit number." })
    })

    test("	should reject a year containing letters", () => {
        const result = YearValidation("two0")
        expect(result).toEqual({ isValid: false, errorMessage: "Year must be a 4-digit number." })
    })

    test("should trim whitespace from year", () => {
        const result = YearValidation(" 2000 ")
        expect(result).toEqual({ isValid: true, value: "2000" })
    })

    test("should accept a whitespace-only year", () => {
        const result = YearValidation(" ")
        expect(result).toEqual({ isValid: true })
    })
})

describe("TypeValidation", () => {
    test.each(["movie", "series", "episode"])("should accept valid type %s", (type) => {
        expect(TypeValidation(type)).toEqual({ isValid: true, value: type });
    })


    test("should accept a missing type", () => {
        const result = TypeValidation(undefined)
        expect(result).toEqual({ isValid: true })
    })


    test("should accept an empty type as no filter", () => {
        const result = TypeValidation("")
        expect(result).toEqual({ isValid: true })
    })

    test("should trim whitespace from type", () => {
        const result = TypeValidation(" movie ")
        expect(result).toEqual({ "isValid": true, "value": "movie" })
    })

    test("should accept a whitespace-only type", () => {
        const result = TypeValidation(" ")
        expect(result).toEqual({ isValid: true })
    })

    test("should reject multiple types", () => {
        const result = TypeValidation(["movie", "series"])
        expect(result).toEqual({ isValid: false, errorMessage: "Type must be a string." })
    })

    test("should reject an unsupported type", () => {
        const result = TypeValidation("film")
        expect(result).toEqual({ isValid: false, errorMessage: "Type must be one of 'movie', 'series', or 'episode'." })
    })
})



