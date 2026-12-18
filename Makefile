.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1673 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1673 demo
grafico:
	./bin/ara1673 grafico assets/grafico.svg
serve:
	./bin/ara1673 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1673 grafico .grafico-check.svg
	diff assets/grafico.svg .grafico-check.svg
	rm -f .grafico-check.svg
	./bin/ara1673 demo > /dev/null
	./bin/ara1673 analyze exemplo/items.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
