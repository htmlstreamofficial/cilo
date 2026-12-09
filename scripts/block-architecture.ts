// What a block's root component takes, read off its main file: the props that carry content in
// place of its own (data, or a default holding a content value) and whether it takes children.
import ts from "typescript";

import { SEAM_PARAMS, SEAM_PARAM_PATTERNS } from "./constants";

interface RootParams {
  // Props that carry content: `data`, or one whose default is a constant or a literal of content.
  content: string[];
  children: boolean;
}

export function rootParams(source: string, component: string): RootParams {
  const file = ts.createSourceFile(
    "block.tsx",
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const parameter = rootFunction(file, component)?.parameters[0];
  const binding = parameter?.name;
  if (!binding || !ts.isObjectBindingPattern(binding))
    return { content: [], children: false };

  const constants = topLevelValues(file);
  const types = propTypes(file, parameter.type);
  const content: string[] = [];
  let children = false;
  for (const element of binding.elements) {
    if (element.dotDotDotToken) continue;
    const key = element.propertyName ?? element.name;
    if (!ts.isIdentifier(key) && !ts.isStringLiteral(key)) continue;
    const name = key.text;
    if (name === "children") children = true;
    else if (name === "data") content.push(name);
    else if (
      !isSeam(name) &&
      element.initializer &&
      !isLiteralUnion(file, types.get(name)) &&
      isContentValue(element.initializer, constants)
    )
      content.push(name);
  }

  return { content, children };
}

function isSeam(name: string): boolean {
  return (
    SEAM_PARAMS.has(name) ||
    SEAM_PARAM_PATTERNS.some((pattern) => pattern.test(name))
  );
}

// The declared type of each prop, from an inline type literal or a local interface or type alias.
function propTypes(
  file: ts.SourceFile,
  type: ts.TypeNode | undefined,
): Map<string, ts.TypeNode> {
  const found = new Map<string, ts.TypeNode>();
  const members =
    type && ts.isTypeLiteralNode(type)
      ? type.members
      : localType(file, type)?.members;
  for (const member of members ?? [])
    if (
      ts.isPropertySignature(member) &&
      member.type &&
      (ts.isIdentifier(member.name) || ts.isStringLiteral(member.name))
    )
      found.set(member.name.text, member.type);

  return found;
}

// A type alias's literal or an interface, when `type` names one the file declares.
function localType(file: ts.SourceFile, type: ts.TypeNode | undefined) {
  if (!type || !ts.isTypeReferenceNode(type) || !ts.isIdentifier(type.typeName))
    return undefined;
  const name = type.typeName.text;
  for (const statement of file.statements) {
    if (ts.isInterfaceDeclaration(statement) && statement.name.text === name)
      return statement;
    if (
      ts.isTypeAliasDeclaration(statement) &&
      statement.name.text === name &&
      ts.isTypeLiteralNode(statement.type)
    )
      return statement.type;
  }

  return undefined;
}

// A prop typed by a union of literals (status: "draft" | "sent") picks one of the block's own
// states, a mode and not content of its own, whatever literal it defaults to.
function isLiteralUnion(
  file: ts.SourceFile,
  type: ts.TypeNode | undefined,
): boolean {
  if (!type) return false;
  if (ts.isParenthesizedTypeNode(type)) return isLiteralUnion(file, type.type);
  if (ts.isLiteralTypeNode(type)) return true;
  if (ts.isUnionTypeNode(type))
    return type.types.every((each) => isLiteralUnion(file, each));
  if (ts.isTypeReferenceNode(type) && ts.isIdentifier(type.typeName)) {
    const name = type.typeName.text;
    const alias = file.statements.find(
      (statement): statement is ts.TypeAliasDeclaration =>
        ts.isTypeAliasDeclaration(statement) && statement.name.text === name,
    );

    return alias ? isLiteralUnion(file, alias.type) : false;
  }

  return false;
}

function rootFunction(file: ts.SourceFile, component: string) {
  for (const statement of file.statements) {
    if (
      ts.isFunctionDeclaration(statement) &&
      statement.name?.text === component
    )
      return statement;
    if (ts.isVariableStatement(statement))
      for (const declaration of statement.declarationList.declarations) {
        const value = declaration.initializer;
        if (
          ts.isIdentifier(declaration.name) &&
          declaration.name.text === component &&
          value &&
          (ts.isArrowFunction(value) || ts.isFunctionExpression(value))
        )
          return value;
      }
  }

  return undefined;
}

// Module constants by name, each marked whether it holds a function (a stand-in seam) or a value.
function topLevelValues(file: ts.SourceFile): Map<string, boolean> {
  const found = new Map<string, boolean>();
  for (const statement of file.statements) {
    if (ts.isFunctionDeclaration(statement) && statement.name)
      found.set(statement.name.text, false);
    else if (ts.isVariableStatement(statement))
      for (const declaration of statement.declarationList.declarations) {
        if (!ts.isIdentifier(declaration.name)) continue;
        const value =
          declaration.initializer && unwrap(declaration.initializer);
        found.set(
          declaration.name.text,
          !value ||
            !(ts.isArrowFunction(value) || ts.isFunctionExpression(value)),
        );
      }
  }

  return found;
}

// A module constant that is no function, or a string, number, array or object literal; an
// imported name or a call is code the block runs, not content it shows.
function isContentValue(
  node: ts.Expression,
  constants: Map<string, boolean>,
): boolean {
  const value = unwrap(node);
  if (ts.isIdentifier(value)) return constants.get(value.text) ?? false;

  return (
    ts.isStringLiteralLike(value) ||
    ts.isTemplateExpression(value) ||
    ts.isNumericLiteral(value) ||
    (ts.isPrefixUnaryExpression(value) && ts.isNumericLiteral(value.operand)) ||
    ts.isArrayLiteralExpression(value) ||
    ts.isObjectLiteralExpression(value)
  );
}

function unwrap(node: ts.Expression): ts.Expression {
  let value = node;
  while (
    ts.isAsExpression(value) ||
    ts.isSatisfiesExpression(value) ||
    ts.isParenthesizedExpression(value)
  )
    value = value.expression;

  return value;
}
