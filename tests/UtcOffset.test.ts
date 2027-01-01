/* global describe, test, expect */

import { Kind } from 'graphql/language';
import { GraphQLUtcOffset } from '../src/scalars/UtcOffset.js';

describe('UtcOffset', () => {
  describe('valid', () => {
    test('serialize', () => {
      const sample = '+02:00';
      expect(GraphQLUtcOffset.serialize(sample)).toEqual(sample);
    });

    test('parseValue', () => {
      const sample = '+05:00';
      expect(GraphQLUtcOffset.parseValue(sample)).toEqual(sample);
    });

    test('parseLiteral', () => {
      const result = '-12:30';
      expect(
        GraphQLUtcOffset.parseLiteral(
          {
            value: '-12:30',
            kind: Kind.STRING,
          },
          {},
        ),
      ).toEqual(result);
    });

    test.each(['+00:00', '-00:00', '+23:59', '-23:59'])('accepts %s', sample => {
      expect(GraphQLUtcOffset.serialize(sample)).toEqual(sample);
      expect(GraphQLUtcOffset.parseValue(sample)).toEqual(sample);
      expect(GraphQLUtcOffset.parseLiteral({ value: sample, kind: Kind.STRING }, {})).toEqual(
        sample,
      );
    });
  });

  describe('invalid', () => {
    test.each(['12:00', '+99:99', '+24:00', '-24:00', '+00:60', '-05:60'])(
      'rejects malformed offset %s',
      sample => {
        expect(() => GraphQLUtcOffset.serialize(sample)).toThrow(/Value is not a valid UTC Offset/);
        expect(() => GraphQLUtcOffset.parseValue(sample)).toThrow(
          /Value is not a valid UTC Offset/,
        );
        expect(() =>
          GraphQLUtcOffset.parseLiteral({ value: sample, kind: Kind.STRING }, {}),
        ).toThrow(/Value is not a valid UTC Offset/);
      },
    );

    describe('not a valid date', () => {
      test('serialize', () => {
        expect(() => GraphQLUtcOffset.serialize('this is not an utc offset')).toThrow(
          /Value is not a valid UTC Offset/,
        );
      });

      test('parseValue', () => {
        expect(() => GraphQLUtcOffset.parseValue('this is not an utc offset')).toThrow(
          /Value is not a valid UTC Offset/,
        );
      });

      test('parseLiteral', () => {
        expect(() =>
          GraphQLUtcOffset.parseLiteral(
            {
              value: 'this is not an utc offset',
              kind: Kind.STRING,
            },
            {},
          ),
        ).toThrow(/Value is not a valid UTC Offset/);
      });

      test('parseLiteral (Int)', () => {
        expect(() =>
          GraphQLUtcOffset.parseLiteral(
            {
              value: 'this is not an utc offset',
              kind: Kind.INT,
            },
            {},
          ),
        ).toThrow(/Can only validate strings as UTC Offset/);
      });
    });
  });
});
