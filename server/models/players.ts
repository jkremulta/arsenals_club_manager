import mongoose, { Schema, Document, Model } from 'mongoose'
import type { Gender, Skill } from '../../shared/types/player'

export interface PlayerDocument extends Document {
  name: string;
  birthday?: Date;
  gender: Gender;
  skill: Skill;
  rank: number;
  games_played: number;
  paid: boolean;
  late: boolean;
}

const playerSchema = new Schema<PlayerDocument>({
  name: {
    type: String,
    required: true,
    minlength: 4,
    maxlength: 50,
  },
  birthday: {
    type: Date,
    required: false,
  },
  gender: {
    type: String,
    enum: ['male', 'female'],
    required: true,
    set: (v: string) => v?.toLowerCase(),
  },
  skill: {
    type: String,
    required: true,
    enum: ['beginner', 'intermediate', 'advanced'],
  },
  rank: {
    type: Number,
    required: true,
    min: 0.5,
    max: 10,
  },
  games_played: {
    type: Number,
    default: 0,
  },
  paid: {
    type: Boolean,
    default: false,
  },
  late: {
    type: Boolean,
    default: false,
  },
})

type PlayerJSON = PlayerDocument & {
  _id: mongoose.Types.ObjectId;
  __v?: number;
  id?: string;
}

playerSchema.set('toJSON', {
  transform: (_document, returnedObject: PlayerJSON) => {
    returnedObject.id = returnedObject._id.toString()
    delete (returnedObject as Partial<PlayerJSON>)._id
    delete (returnedObject as Partial<PlayerJSON>).__v
  },
})

const Player: Model<PlayerDocument> = mongoose.model<PlayerDocument>(
  'Player',
  playerSchema,
)

export default Player
