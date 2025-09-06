import { defineStore } from 'pinia'
import axios from 'axios'

export const useVersesStore = defineStore('verses', {
  state: () => ({
    verses: [],
  }),
  actions: {
    async addVerse() {
        const n = Math.floor(Math.random() * 66) + 1
        const url = `https://api.getbible.net/v2/kjv/${n}.json`
        const { data } = await axios.get(url)

        const chapter = data.chapters[Math.floor(Math.random() * data.chapters.length)]
        const verse = chapter.verses[Math.floor(Math.random() * chapter.verses.length)]
        const verse_string="\"" + verse.text + "\" " + verse.name 
        this.verses.unshift(verse_string)

        if (this.verses.length > 5) {
            this.verses.pop()
        }
    },
  }
})
